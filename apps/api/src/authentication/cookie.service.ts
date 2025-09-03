import { Injectable } from '@nestjs/common'
import { COOKIE_EXPIRATION_TIMES, CookieNameEnumerator, getDomainForCookie, ISignTokenResponse, isSecureEnvironment } from '@g42-workspace/shared'
import { Request, Response } from 'express'

@Injectable()
export class CookieService {
    public setSignInCookies(req: Request, res: Response, signedToken: ISignTokenResponse) {
        res.cookie(CookieNameEnumerator.ACCESS_TOKEN, signedToken.access_token, {
            httpOnly: true,
            secure: isSecureEnvironment(),
            sameSite: 'lax',
            maxAge: COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.ACCESS_TOKEN],
            domain: getDomainForCookie(req?.headers?.origin)
        })

        res.cookie(CookieNameEnumerator.REFRESH_TOKEN, signedToken.refresh_token, {
            httpOnly: true,
            secure: isSecureEnvironment(),
            sameSite: 'lax',
            maxAge: COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.REFRESH_TOKEN],
            domain: getDomainForCookie(req?.headers?.origin)
        })
    }

    public removeSignInCookies(req: Request, res: Response): void {
        res.clearCookie(CookieNameEnumerator.ACCESS_TOKEN, {
            httpOnly: true,
            secure: isSecureEnvironment(),
            sameSite: 'lax',
            domain: getDomainForCookie(req?.headers?.origin)
        })

        res.clearCookie(CookieNameEnumerator.REFRESH_TOKEN, {
            httpOnly: true,
            secure: isSecureEnvironment(),
            sameSite: 'lax',
            domain: getDomainForCookie(req?.headers?.origin)
        })

        res.clearCookie(CookieNameEnumerator.TEMP_TOKEN, {
            httpOnly: true,
            secure: isSecureEnvironment(),
            sameSite: 'lax',
            domain: getDomainForCookie(req?.headers?.origin)
        })
    }

    public setTempAccessCookie(req: Request, res: Response, signedToken: string) {
        res.cookie(CookieNameEnumerator.TEMP_TOKEN, signedToken, {
            httpOnly: true,
            secure: isSecureEnvironment(),
            sameSite: 'lax',
            maxAge: COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.TEMP_TOKEN],
            domain: getDomainForCookie(req?.headers?.origin)
        })
    }
}

// await ctx?.request?.cookieStore?.set({
//   domain: domainApplication,
//   name: `session_${process.env.NODE_ENV}`,
//   value: sessionCookie,
//   sameSite: 'lax',
//   httpOnly: true,
//   secure: process.env.NODE_ENV !== 'development',
//   expires: new Date(Date.now() + EXPIRY_TIME_FOR_TOKEN_IN_MILLI_SECONDS),
// });
