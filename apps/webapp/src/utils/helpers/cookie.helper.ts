import { jwtDecode } from 'jwt-decode'
import { ICookie, KeyValuePair, UserTypeEnumerator } from '@g42-workspace/shared'

let cachedToken: string | undefined = undefined
let isAdminCache: boolean | undefined = undefined
let tokenExpiryTime: number | undefined = undefined

export const validateCookie = (cookie?: ICookie, validTemp?: boolean): { isValid: boolean; cookiePresent: boolean; validTemp: boolean; isAdmin: boolean } => {
    if (!cookie?.value) {
        cachedToken = undefined
        tokenExpiryTime = undefined
        return { isValid: false, cookiePresent: false, validTemp: !!validTemp, isAdmin: false }
    }

    const currentTime: number = Math.floor(Date.now() / 1000)

    if (tokenExpiryTime && !cookie?.value) {
        tokenExpiryTime = undefined
    }

    if (cookie?.value && (!cachedToken || cachedToken !== cookie.value)) {
        const decoded: KeyValuePair = jwtDecode(cookie.value)
        if (decoded?.roles?.includes(UserTypeEnumerator.ADMIN)) {
            isAdminCache = true
        } else {
            isAdminCache = false
        }

        tokenExpiryTime = decoded?.exp

        if (!tokenExpiryTime || currentTime > tokenExpiryTime) {
            return { isValid: false, cookiePresent: !!cookie?.value, validTemp: !!validTemp, isAdmin: !!isAdminCache }
        }
    }

    if (tokenExpiryTime && currentTime > tokenExpiryTime) {
        return { isValid: false, cookiePresent: !!cookie?.value, validTemp: !!validTemp, isAdmin: false }
    }

    cachedToken = cookie?.value

    return { isValid: true, cookiePresent: !!cookie?.value, validTemp: !!validTemp, isAdmin: !!isAdminCache }
}
