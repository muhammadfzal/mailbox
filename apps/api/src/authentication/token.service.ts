import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import {
    COOKIE_EXPIRATION_TIMES,
    CookieNameEnumerator,
    CustomError,
    ErrorMessagesEnumerator,
    HttpStatusCodeEnumerator,
    IPlatformCustomError,
    ISignToken,
    ISignTokenResponse,
    IUserProfile,
    JWT_CONFIG,
    KeyValuePair
} from '@g42-workspace/shared'

@Injectable()
export class TokenService {
    public constructor(private readonly jwtService: JwtService) {}

    public signToken({ email, id, ...data }: IUserProfile): ISignTokenResponse {
        const roles = data?.role
        const token: ISignToken = { email, id, roles: [roles] }

        return {
            access_token: this.jwtService.sign(token),
            refresh_token: this.jwtService.sign({ email, id } as ISignToken, { expiresIn: COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.REFRESH_TOKEN] }),
            user: { email, id, ...data }
        }
    }

    public signTokenAccessToken({ email, id, ...data }: IUserProfile, refreshToken: string): ISignTokenResponse {
        const roles = data?.role
        const token: ISignToken = { email, id, roles: [roles] }

        return {
            access_token: this.jwtService.sign(token),
            refresh_token: refreshToken,
            user: { email, id, ...data }
        }
    }

    public signExpiryLinkToken({ email, id }: IUserProfile): string {
        return this.jwtService.sign({ email, id } as ISignToken, { expiresIn: JWT_CONFIG.FORGOT_PASSWORD_LINK_EXPIRY })
    }

    public decodeToken(token: string): ISignToken {
        return this.jwtService.decode(token) as ISignToken
    }

    public verifyToken(token: string): ISignToken {
        try {
            return this.jwtService.verify(token)
        } catch (error) {
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
        }
    }

    public checkExpiry(expiry: number): boolean | IPlatformCustomError {
        const currentTime: number = Math.floor(Date.now() / 1000)

        if (currentTime > expiry) {
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.TOKEN_EXPIRED)
        }
        return true
    }

    public createToken(input: KeyValuePair): string {
        return this.jwtService.sign(input)
    }
}
