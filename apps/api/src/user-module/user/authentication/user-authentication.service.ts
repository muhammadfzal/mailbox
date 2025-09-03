import { Repository } from 'typeorm'
import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import {
    COOKIE_EXPIRATION_TIMES,
    CookieNameEnumerator,
    CustomError,
    DEV_PASSWORD,
    ErrorMessagesEnumerator,
    HttpStatusCodeEnumerator,
    IAccessToken,
    IProviderTokenDecode,
    ISignToken,
    ISignTokenResponse,
    IUserProfile,
    KeyValuePair,
    PlatformCustomError,
    ProviderTypeEnumerator
} from '@g42-workspace/shared'
import { BaseClass, ProfileEntity } from '@g42-workspace/shared-api'
import { TokenService } from '../../../authentication/token.service'
import { AccessTokenService } from '../access-tokens/access-tokens.service'
import { UserService } from '../user.service'
import { LoginTicket, OAuth2Client, TokenPayload } from 'google-auth-library'
import { CookieService } from '../../../authentication/cookie.service'
import { Request, Response } from 'express'
import { HttpService } from '@nestjs/axios'
import { AxiosResponse } from 'axios'
import { createRemoteJWKSet, jwtVerify } from 'jose'
import * as jwt from 'jsonwebtoken'

@Injectable()
export class UserAuthenticationService extends BaseClass<ProfileEntity> {
    private oauthClient: OAuth2Client
    private appleIssuer = 'https://appleid.apple.com'
    private appleAudience = process.env.APPLE_CLIENT_ID || 'com.helmetverse.ai'
    private jwksUri = new URL('https://appleid.apple.com/auth/keys')
    private JWKS = createRemoteJWKSet(this.jwksUri)

    public constructor(
        @InjectRepository(ProfileEntity)
        private readonly userRepository: Repository<ProfileEntity>,
        private readonly tokenService: TokenService,
        private readonly accessTokenService: AccessTokenService,
        private readonly userService: UserService,
        private readonly cookieService: CookieService,
        private readonly httpService: HttpService
    ) {
        super(userRepository)
        this.oauthClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
    }

    /**
     * This is a basic protection api for dev purposes on the FE
     * **/

    public verifyPassword(password: string, req: Request, res: Response): boolean {
        if (password === DEV_PASSWORD) {
            const signedToken: string = this.tokenService.createToken({
                verified: true
            })
            this.cookieService.setTempAccessCookie(req, res, signedToken)
            return true
        }
        return false
    }

    /**
     * validates a user to generate an access token for them to log in
     * @token this is the token from provider that needs to be verified at backend, like google oauth
     * @email email, this may or may not be available with other providers
     * @provider the provider type, google, twitter etc.
     */

    public async nextAuthSignIn(
        token: string,
        email: string,
        provider: ProviderTypeEnumerator,
        req: Request,
        res: Response
    ): Promise<IUserProfile | PlatformCustomError> {
        // TODO: You can add email validation by comparing provider with email but at the end
        // wrong github token

        const decodedToken: IProviderTokenDecode = await this.verifyToken(token, provider)

        const userExists: boolean = await this.exists([{ email: decodedToken.email || email }])

        let user: IUserProfile | PlatformCustomError

        if (!userExists) {
            throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.USER_NOT_FOUND)
        } else {
            user = await this.userService.get([{ email: decodedToken.email || email }], undefined, {})
        }

        if (user instanceof PlatformCustomError) throw user

        const signedToken: ISignTokenResponse | PlatformCustomError = await this.saveUserTokenAndReturnSignInResponse(user, provider)

        if (signedToken instanceof PlatformCustomError) throw signedToken

        this.cookieService.setSignInCookies(req, res, signedToken)

        return user
    }

    /**
     * This function signs out a user, it will remove the refresh token and clear the cookies
     * **/

    public async signOut(req: Request, res: Response): Promise<boolean | PlatformCustomError> {
        const cookies: KeyValuePair = req.cookies

        const refreshToken: string | undefined = cookies[CookieNameEnumerator.REFRESH_TOKEN]

        if (refreshToken) {
            const existingToken: IAccessToken = await this.accessTokenService.findRefreshToken(refreshToken)

            const deleteStatus: boolean = await this.accessTokenService.deleteOldToken(existingToken)

            if (!deleteStatus) {
                console.log('Token was found, but not able to delete it.')
            }
        }

        this.cookieService.removeSignInCookies(req, res)

        return true
    }

    /**
     * creates a new token based on a valid refresh token
     * @returns the object containing the access token, refresh token and the user object
     * @param req
     * @param res
     */
    // TODO: Autoremove tokens from DB
    public async refreshToken(req: Request, res: Response): Promise<boolean | PlatformCustomError> {
        const cookies: KeyValuePair = req.cookies

        const refreshToken: string | undefined = cookies[CookieNameEnumerator.REFRESH_TOKEN]

        if (!refreshToken) throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.TOKEN_NOT_PROVIDED)

        if (!this.tokenService.verifyToken(refreshToken)) throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.INVALID_TOKEN)

        const existingToken: IAccessToken = await this.accessTokenService.findRefreshToken(refreshToken)

        if (!existingToken) throw CustomError(HttpStatusCodeEnumerator.NOT_FOUND, ErrorMessagesEnumerator.TOKEN_NOT_FOUND)

        if (!existingToken.user) throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.USER_NOT_FOUND)

        this.tokenService.checkExpiry(existingToken.expiry_datetime / 1000) // to revert back to original

        const signedToken: ISignTokenResponse | PlatformCustomError = await this.createNewAccessTokenAndReturnSignInResponse(existingToken.user, refreshToken)

        if (signedToken instanceof PlatformCustomError) throw signedToken

        this.cookieService.setSignInCookies(req, res, signedToken)

        return true
    }

    /**
     * stores the access token against a user
     * @param user the user object
     * @param provider
     * @returns the object containing the new access token, new refresh token and the user object
     */
    private async saveUserTokenAndReturnSignInResponse(
        user: IUserProfile,
        provider: ProviderTypeEnumerator
    ): Promise<ISignTokenResponse | PlatformCustomError> {
        const { access_token, refresh_token, ...data }: ISignTokenResponse = this.tokenService.signToken(user)

        const { exp }: ISignToken = this.tokenService.decodeToken(access_token)

        const signedToken: ISignTokenResponse = {
            access_token,
            refresh_token,
            ...data
        }

        const accessTokenEntry: boolean = await this.accessTokenService.addToken({
            refresh_token,
            expiry_datetime: exp * 1000,
            user,
            provider
        })

        if (accessTokenEntry) return signedToken

        return CustomError(HttpStatusCodeEnumerator.BAD_REQUEST)
    }

    /**
     * it only creates a new access token, does not save anything.
     * @param user the user object
     * @param refreshToken
     * @returns the object containing the new access token, old refresh token and the user object
     */
    private async createNewAccessTokenAndReturnSignInResponse(user: IUserProfile, refreshToken: string): Promise<ISignTokenResponse | PlatformCustomError> {
        const { access_token, refresh_token, ...data }: ISignTokenResponse = this.tokenService.signTokenAccessToken(user, refreshToken)

        const signedToken: ISignTokenResponse = {
            access_token,
            refresh_token,
            ...data
        }

        if (access_token) return signedToken

        return CustomError(HttpStatusCodeEnumerator.BAD_REQUEST)
    }

    private async verifyToken(idToken: string, provider: ProviderTypeEnumerator): Promise<IProviderTokenDecode> {
        if (provider === ProviderTypeEnumerator.GOOGLE) {
            return this.verifyGoogleIdToken(idToken)
        } else if (provider === ProviderTypeEnumerator.GITHUB) {
            return await this.verifyGithubToken(idToken)
        } else if (provider === ProviderTypeEnumerator.LINKEDIN) {
            return await this.verifyLinkedInToken(idToken)
        } else if (provider === ProviderTypeEnumerator.FACEBOOK) {
            return await this.verifyFacebookIdToken(idToken)
        } else if (provider === ProviderTypeEnumerator.APPLE) {
            return await this.verifyAppleIdToken(idToken)
        } else if (provider === ProviderTypeEnumerator.SUPABASE) {
            return await this.verifySupabaseToken(idToken)
        } else {
            throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST)
        }
    }

    private async verifyLinkedInToken(idToken: string): Promise<IProviderTokenDecode> {
        try {
            const response = await this.httpService.axiosRef.get('https://api.linkedin.com/v2/userinfo', {
                headers: {
                    Authorization: `Bearer ${idToken}`
                }
            })

            if (response.status !== 200) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.FAILED_TO_VERIFY_TOKEN_PROVIDER)
            }

            if (!response?.data?.email || (response?.data?.email && !response?.data?.email_verified)) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.GITHUB_EMAIL_UNVERIFIED)
            }

            const currentTime: number = Math.floor(Date.now() / 1000)

            return {
                email: response.data.email,
                name: response.data.name,
                picture: response.data.picture,
                id: response.data.sub,
                iat: currentTime,
                exp: currentTime + COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.ACCESS_TOKEN]
            }
        } catch (error) {
            if (error?.response?.status === HttpStatusCodeEnumerator.UNAUTHORIZED) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.INVALID_TOKEN)
            } else if (error?.response?.status) {
                throw CustomError(error?.response?.status, ErrorMessagesEnumerator.FAILED_TO_VERIFY_TOKEN_PROVIDER)
            }

            throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.INVALID_TOKEN)
        }
    }

    private async verifyGithubToken(idToken: string): Promise<IProviderTokenDecode> {
        try {
            const response = await this.httpService.axiosRef.get('https://api.github.com/user', {
                headers: {
                    Authorization: `Bearer ${idToken}`
                }
            })

            const emailsResponse = await this.httpService.axiosRef.get('https://api.github.com/user/emails', {
                headers: {
                    Authorization: `Bearer ${idToken}`
                }
            })

            if (response.status !== 200 || emailsResponse.status !== 200) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.FAILED_TO_VERIFY_TOKEN_PROVIDER)
            }

            const primaryEmail: string | null = emailsResponse.data.find((email: KeyValuePair) => email.primary && email.verified)?.email || undefined

            if (!primaryEmail) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.GITHUB_EMAIL_UNVERIFIED)
            }

            const created_at = new Date(response.data.created_at).getTime() / 1000

            return {
                email: primaryEmail,
                name: response.data.name,
                picture: response.data.avatar_url,
                id: response.data.id,
                iat: created_at,
                exp: created_at + COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.ACCESS_TOKEN]
            }
        } catch (error) {
            if (error?.response?.status === HttpStatusCodeEnumerator.UNAUTHORIZED) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.INVALID_TOKEN)
            } else if (error?.response?.status) {
                throw CustomError(error?.response?.status, ErrorMessagesEnumerator.FAILED_TO_VERIFY_TOKEN_PROVIDER)
            }

            throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.INVALID_TOKEN)
        }
    }

    private async verifyGoogleIdToken(idToken: string): Promise<IProviderTokenDecode> {
        // expiry check, and common fields
        try {
            const ticket: LoginTicket = await this.oauthClient.verifyIdToken({
                idToken,
                audience: process.env.GOOGLE_CLIENT_ID
            })

            const payload: TokenPayload = ticket.getPayload()

            if (!payload) {
                throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
            }

            return {
                email: payload.email,
                name: payload.name,
                picture: payload.picture,
                id: payload.sub,
                iat: payload.iat,
                exp: payload.exp
            }
        } catch (error) {
            console.log(error)
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
        }
    }

    private async verifyFacebookIdToken(idToken: string): Promise<IProviderTokenDecode> {
        try {
            const appAccessToken = `${process.env.FACEBOOK_CLIENT_ID || ''}|${process.env.FACEBOOK_CLIENT_SECRET || ''}`

            const response: AxiosResponse = await this.httpService.axiosRef.get(`https://graph.facebook.com/v23.0/debug_token`, {
                params: {
                    input_token: idToken,
                    access_token: appAccessToken
                }
            })

            if (response.status !== 200) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.FAILED_TO_VERIFY_TOKEN_PROVIDER)
            }

            if (!response?.data?.data?.is_valid) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.FACEBOOK_USER_NOT_VALID)
            }

            const responseUser: AxiosResponse = await this.httpService.axiosRef.get(`https://graph.facebook.com/v23.0/${response.data.data.user_id}`, {
                params: {
                    fields: 'id,name,email,picture',
                    access_token: idToken
                }
            })

            if (response.status !== 200) {
                throw CustomError(HttpStatusCodeEnumerator.INTERNAL_SERVER_ERROR, ErrorMessagesEnumerator.FAILED_TO_GET_FACEBOOK_USER_INFO)
            }

            const currentTime: number = Math.floor(Date.now() / 1000)

            return {
                email: responseUser.data.email,
                name: responseUser.data.name,
                picture: responseUser.data.picture.data.url,
                id: responseUser.data.id,
                iat: currentTime,
                exp: currentTime + COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.ACCESS_TOKEN]
            }
        } catch (error) {
            console.log(error)
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
        }
    }

    private async verifyAppleIdToken(idToken: string): Promise<IProviderTokenDecode> {
        try {
            const { payload } = await jwtVerify(idToken, this.JWKS, {
                issuer: this.appleIssuer,
                audience: this.appleAudience
            })

            if (typeof payload.email !== 'string' || !payload.sub) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.FAILED_TO_VERIFY_TOKEN_PROVIDER)
            }

            if (!payload.email_verified) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.APPLE_EMAIL_UNVERIFIED)
            }

            const currentTime: number = Math.floor(Date.now() / 1000)

            return {
                email: payload.email,
                id: payload.sub,
                iat: currentTime,
                exp: currentTime + COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.ACCESS_TOKEN]
            }
        } catch (err) {
            console.log('❌ Apple ID token verification failed:', err)
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
        }
    }

    private async verifySupabaseToken(idToken: string): Promise<IProviderTokenDecode> {
        try {
            const payload: any = jwt.verify(idToken, 'ZDC4hxdYD9oh/t2urbKxl8r1WHxpWbvEXGcSxGMe8MTUnlxDfKHnlPCbHgTBgz7Ir+cA6UHVqYFbTuj2haghdA==')

            if (typeof payload.email !== 'string' || !payload.sub) {
                throw CustomError(HttpStatusCodeEnumerator.BAD_REQUEST, ErrorMessagesEnumerator.FAILED_TO_VERIFY_TOKEN_PROVIDER)
            }

            const currentTime: number = Math.floor(Date.now() / 1000)

            return {
                email: payload.email,
                id: payload.sub,
                iat: currentTime,
                exp: currentTime + COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.ACCESS_TOKEN]
            }
        } catch (err) {
            console.log('❌ Supabase ID token verification failed:', err)
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
        }
    }
}
