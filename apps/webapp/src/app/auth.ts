import Google from 'next-auth/providers/google'
import Github from 'next-auth/providers/github'
import Facebook from 'next-auth/providers/facebook'
import LinkedIn from 'next-auth/providers/linkedin'
import Apple from 'next-auth/providers/apple'
import NextAuth from 'next-auth'
import { COOKIE_EXPIRATION_TIMES, CookieNameEnumerator } from '@g42-workspace/shared'

const isLocalhost = process.env.FRONTEND_BASE_URL?.includes('localhost')

export const { handlers, auth } = NextAuth({
    session: { strategy: 'jwt', maxAge: COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.ACCESS_TOKEN] },
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID || '',
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
        }),
        Github({
            clientId: process.env.GITHUB_CLIENT_ID || '',
            clientSecret: process.env.GITHUB_CLIENT_SECRET || ''
        }),
        LinkedIn({
            clientId: process.env.LINKEDIN_CLIENT_ID || '',
            clientSecret: process.env.LINKEDIN_CLIENT_SECRET || '',
            authorization: {
                params: {
                    scope: 'openid profile email'
                }
            }
        }),
        Facebook({
            clientId: process.env.FACEBOOK_CLIENT_ID || '',
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET || ''
        }),
        Apple({
            clientId: process.env.APPLE_CLIENT_ID || '',
            clientSecret: process.env.APPLE_CLIENT_SECRET || '',
            authorization: {
                params: {
                    scope: 'name email',
                    response_mode: 'form_post',
                    response_type: 'code'
                }
            }
        })
    ],
    ...(isLocalhost
        ? {}
        : {
              cookies: {
                  callbackUrl: {
                      name: '__Secure-next-auth.callback-url',
                      options: { httpOnly: false, sameSite: 'none', path: '/', secure: true }
                  }
              }
          }),
    callbacks: {
        async jwt({ token, account, profile }) {
            // Add auth provider and access token to the token
            if (account) {
                token.provider = account.provider
                token.accessToken = account.access_token
                token.id_token = account.id_token
                token.expires_at = account.expires_at
            }

            if (profile) {
                token.email = profile.email
                token.name = profile.name
                token.picture = profile?.picture // available on most providers
                token.providerId = profile?.sub || profile?.id
            }

            return token
        },

        async session({ session, token }) {
            // Add provider and access token to the session
            // keep in mind that apple etc give somestuff only on the first login
            if (session.user) {
                // session.user.provider = token.provider as string;
                session.accessToken = (token.accessToken as string) || ''
                session.user.email = token.email || ''
                session.user.name = token.name || undefined
                session.user.image = token.picture || undefined
                // session.expires = token.expires_at;
                session.idToken = (token.id_token as string) || ''
                session.provider = (token.provider as string) || ''
                session.providerId = (token.providerId as string) || ''
            }
            return session
        }
    }
})
