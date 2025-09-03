import { RequestCookie } from 'next/dist/compiled/@edge-runtime/cookies'
import { NextRequest, NextResponse } from 'next/server'
import { validateCookie } from '@utils'
import { CookieNameEnumerator } from '@g42-workspace/shared'
import { jwtDecode } from 'jwt-decode'

export function middleware(request: NextRequest) {
    const currentSessionCookie: RequestCookie | undefined = request.cookies.get(CookieNameEnumerator.ACCESS_TOKEN)

    const tempSessionCookie: RequestCookie | undefined = request.cookies.get(CookieNameEnumerator.TEMP_TOKEN)

    let validTemp = false

    if (tempSessionCookie) {
        const decodedTemp: any = jwtDecode(tempSessionCookie.value)
        validTemp = !!decodedTemp?.verified
    }

    const isCookieValid: { isValid: boolean; cookiePresent: boolean; isAdmin: boolean } = validateCookie(currentSessionCookie, validTemp)

    const response = NextResponse.next()
    response.headers.set(
        'x-cookie-valid',
        JSON.stringify({
            isValid: isCookieValid.isValid,
            cookiePresent: isCookieValid.cookiePresent,
            isDev: validTemp,
            isAdmin: isCookieValid?.isAdmin || false
        })
    )

    return response
}
