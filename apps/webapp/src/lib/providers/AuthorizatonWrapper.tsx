'use client'

import { Loader } from '@components'
import { useAuthState, useDesignStore, useUserState } from '@store'
import { FC, ReactNode, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { usePathname, useRouter } from 'next/navigation'

type Props = {
    parsedHeader?: { isValid: boolean; cookiePresent: boolean; isDev: boolean; isAdmin: boolean }
    children: ReactNode
}

const Authorization: FC<Props> = ({ children, parsedHeader }) => {
    const pathname = usePathname()
    const router = useRouter()
    const [redirectChecked, setRedirectChecked] = useState(false)

    const isAuth = useAuthState((state) => state.isAuth)
    const setIsAuth = useAuthState((state) => state.setIsAuth)
    const setIsDevAuth = useAuthState((state) => state.setIsDevAuth)
    const setIsAdmin = useAuthState((state) => state.setIsAdmin)
    const setShowLoginPopup = useAuthState((state) => state.setShowLoginPopup)

    const userId = useUserState((state) => state.id)
    const entry = useUserState((state) => state.entry)
    const updateUser = useUserState((state) => state.updateUser)
    const peer_voted = useUserState((state) => state.peer_voted)

    const designId = useDesignStore((state) => state.designId)
    const voteId = useDesignStore((state) => state.voteId)

    const redirect = useMemo(() => {
        const authCheck = isAuth || parsedHeader?.isValid !== undefined

        if (!authCheck || (isAuth && !userId)) {
            return false
        }

        // if entry exists then no creator page should be accessible except vote page
        if (entry?.id && pathname.includes('/creator')) {
            if (!peer_voted) {
                if (pathname !== '/creator/vote') {
                    return '/creator/vote'
                } else {
                    return false
                }
            }
            return `/entries/${entry.id}`
        }
        // if user is not signed in and if he's on any creators page, redirect him to main creator page
        if (!authCheck && pathname.includes('/creator') && pathname !== '/creator') {
            return `/creator`
        }

        // if there is no designId, and no entry ID, then
        if (authCheck && !designId && pathname.includes('/creator') && pathname !== '/creator' && pathname !== '/creator/vote') {
            return `/creator`
        }

        return false
    }, [isAuth, parsedHeader, pathname, designId, voteId, entry])

    // const { data: profileData, loading: loadingProfile } = useQuery(GET_SELF_PROFILE, {
    //     fetchPolicy: 'cache-first',
    //     skip: !isAuth,
    //     notifyOnNetworkStatusChange: true
    // });

    useEffect(() => {
        parsedHeader?.isValid !== undefined && setIsAuth(!!parsedHeader?.isValid)
        parsedHeader?.isDev !== undefined && setIsDevAuth(!!parsedHeader?.isDev)
        parsedHeader?.isAdmin !== undefined && setIsAdmin(!!parsedHeader?.isAdmin)
    }, [parsedHeader])

    // useEffect(() => {
    //     if (!loadingProfile && profileData?.getSelfProfile) {
    //         updateUser(profileData.getSelfProfile);
    //     }
    // }, [profileData, loadingProfile]);

    useEffect(() => {
        if (parsedHeader?.isValid !== undefined || isAuth) {
            if (redirect) {
                console.log('redirecting to:', redirect)
                router.replace(redirect)
                setTimeout(() => {
                    setRedirectChecked(true)
                }, 100)
            } else {
                setRedirectChecked(true)
            }
        }
    }, [redirect, parsedHeader, redirectChecked])

    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement

            if (target.closest('[data-trigger-popup="login"]')) {
                !isAuth && setShowLoginPopup(true)
            }
        }

        document.addEventListener('click', handleClick)

        return () => document.removeEventListener('click', handleClick)
    }, [isAuth])

    if (!redirectChecked) {
        return <Loader className="w-dvw h-dvh" />
    }

    return <>{children}</>
}

export default Authorization
