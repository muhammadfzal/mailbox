'use client'

import { useLazyQuery, useMutation } from '@apollo/client'
import { getSession, signIn } from 'next-auth/react'
// import { GET_SELF_PROFILE, NEXT_AUTH_LOGIN } from '@libs/graphql';
import { ProviderTypeEnumerator } from '@g42-workspace/shared'
import { useCallback, useEffect } from 'react'
import { getTokenForProvider } from '@utils'
import { useUserState } from '@store'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

type UseSignUpProps = {
    isProcessing: (input: boolean) => void
    handleStep?: (step: number) => void
    nextUrl?: string
    hardRefresh?: boolean
}

function openPopupLogin(url: string) {
    const popupWidth = Math.min(0.9 * window.innerWidth, 500)
    const popupHeight = Math.min(0.9 * window.innerHeight, 600)
    const left = window.screenX + (window.innerWidth - popupWidth) / 2
    const top = window.screenY + (window.innerHeight - popupHeight) / 2

    return window.open(url, 'OAuthLoginPopup', `width=${popupWidth},height=${popupHeight},left=${left},top=${top},resizable,scrollbars=yes`)
}

export function useSignUp({ isProcessing, nextUrl, hardRefresh = false }: UseSignUpProps) {
    //   const [loginUser, { data: signInData, loading: signLoading }] =
    //     useMutation(NEXT_AUTH_LOGIN);
    //   const [getSelfProfile] = useLazyQuery(GET_SELF_PROFILE, {
    //     fetchPolicy: 'network-only',
    //     notifyOnNetworkStatusChange: true,
    //   });
    const { updateUser } = useUserState()
    const router = useRouter()

    //   useEffect(() => {
    //     if (!signLoading && signInData) {
    //       updateUser(signInData.nextAuthLogin);
    //     }
    //   }, [signInData, signLoading]);

    const handlePopUp = useCallback(
        async (url: string, provider: ProviderTypeEnumerator, onOpenChange: (close: boolean) => void, setProcessing: (val: boolean) => void) => {
            const popup = openPopupLogin(url)

            if (!popup) {
                toast('Please unblock popups for this site.')
                console.error('❌ Popup blocked')
                setProcessing(false)
                return
            }

            const timer = setInterval(() => {
                if (popup.closed) {
                    toast('Popup manually closed by user.')
                    console.warn('Popup manually closed by user.')
                    clearInterval(timer)
                    window.removeEventListener('message', handleMessage)
                    setProcessing(false)
                }
            }, 500)

            const handleMessage = async (event: MessageEvent) => {
                if (event.data === 'google-auth-success') {
                    clearInterval(timer)
                    popup.close()
                    window.removeEventListener('message', handleMessage)
                    toast('Sign in Successful.')
                    const session = await getSession()

                    if (!session) {
                        console.error('Sign In failed')
                        toast('Sign in failed. Please try again.')
                        setProcessing(false)
                        return
                    }

                    if (!session.user?.email) {
                        toast.error(`Please connect your email with your ${provider.toLowerCase()} account in order for successful login.`)
                        console.error('Facebook login failed: No email was returned from the provider.')
                        setProcessing(false)
                        onOpenChange(false)
                        return
                    }

                    await loginUserFunction({
                        token: getTokenForProvider(provider, session),
                        provider: provider,
                        email: session.user.email || ''
                    }).then(() => {
                        onOpenChange(false)
                        const event = new CustomEvent('header-info-refresh')
                        window.dispatchEvent(event)
                        setProcessing(false)
                        if (nextUrl) {
                            router.push('/creator')
                        }
                        if (hardRefresh) {
                            window.location.reload()
                        }
                    })
                }
            }

            window.addEventListener('message', handleMessage, false)
        },
        []
    )

    async function loginUserFunction({ token, provider, email }: { token: string; provider: string; email: string }): Promise<void> {
        // await loginUser({
        //   variables: {
        //     token,
        //     provider,
        //     email,
        //   },
        //   fetchPolicy: 'no-cache',
        //   onCompleted: async () => {
        //     await getSelfProfile();
        //   },
        // });
        return
    }

    async function continueWithProvider(provider: ProviderTypeEnumerator, onOpenChange: (close: boolean) => void) {
        try {
            isProcessing(true)
            const result = await signIn(`${provider}`.toLowerCase(), {
                redirect: false,
                redirectTo: `${window.location.origin}/api/success`
            })

            if (result?.error) {
                toast('Sign in failed. Please try again.')
                console.error(result.error)
                isProcessing(false)
                return
            }

            if (!result?.url) throw new Error('No login URL returned')

            await handlePopUp(result.url, provider, onOpenChange, isProcessing)
        } catch (error) {
            toast('Sign in failed. Please try again.')
            console.error(error)
            isProcessing(false)
        }
    }

    return { continueWithProvider }
}
