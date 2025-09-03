import { ProviderTypeEnumerator } from '@g42-workspace/shared'
import { Session } from 'next-auth'

import { SignJWT } from 'jose'
import { createPrivateKey } from 'crypto'

export function getTokenForProvider(provider: ProviderTypeEnumerator, session: Session): string {
    switch (provider) {
        case ProviderTypeEnumerator.GOOGLE:
            return session.idToken || ''

        case ProviderTypeEnumerator.GITHUB:
            return session.accessToken || ''

        case ProviderTypeEnumerator.LINKEDIN:
            return session.accessToken || ''

        case ProviderTypeEnumerator.FACEBOOK:
            return session.accessToken || ''

        case ProviderTypeEnumerator.APPLE:
            return session.idToken || ''

        default:
            return ''
    }
}

export const generateAppleClientSecret = async () => {
    try {
        const privateKey = process.env.APPLE_PRIVATE_KEY!.replace(/\\n/g, '\n') // use the .p8 content from env
        const teamId = process.env.APPLE_TEAM_ID!
        const clientId = process.env.APPLE_CLIENT_ID!
        const keyId = process.env.APPLE_KEY_ID!
        const now = Math.floor(Date.now() / 1000)

        // Ensure all required parameters are present
        if (!privateKey || !teamId || !clientId || !keyId) {
            console.error('Missing required parameters for Apple client secret generation')
            return ''
        }

        console.log('privateKey', privateKey)
        console.log('teamId', teamId)
        console.log('clientId', clientId)
        console.log('keyId', keyId)

        const token = await new SignJWT({})
            .setProtectedHeader({ alg: 'ES256', kid: keyId })
            .setIssuer(teamId)
            .setAudience('https://appleid.apple.com')
            .setSubject(clientId)
            .setIssuedAt(now)
            .setExpirationTime(now + 60 * 60 * 24 * 30) // 30 days instead of 6 months
            .sign(createPrivateKey(privateKey))

        console.log('Generated Apple client secret:', token)

        return token
    } catch (error) {
        console.error('Error generating Apple client secret:', error)
        return ''
    }
}
