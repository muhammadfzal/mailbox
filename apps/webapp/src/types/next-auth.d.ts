// types/next-auth.d.ts

import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
    interface Session {
        idToken?: string
        accessToken?: string
        provider?: string
        providerId?: string
        user: {
            id?: string
            email?: string
            name?: string
            image?: string
            // Any other custom user fields
            role?: 'admin' | 'user' | 'moderator'
        } & DefaultSession['user']
    }

    interface User {
        id: string
        role?: string
        providerId?: string
    }
}
