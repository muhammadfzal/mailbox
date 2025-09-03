'use client'

import { LoginDialog } from '@components'
import { useAuthState } from '@store'
import { FC, ReactNode, useMemo } from 'react'
import { usePathname } from 'next/navigation'

type Props = {
    children: ReactNode
}

const LoginWrapper: FC<Props> = ({ children }) => {
    const pathname = usePathname()
    const isAuth = useAuthState((state) => state.isAuth)
    const showLoginPopup = useAuthState((state) => state.showLoginPopup)
    const setShowLoginPopup = useAuthState((state) => state.setShowLoginPopup)
    const isSecurePage = useMemo(() => {
        return pathname.includes('/creator') || pathname.includes('/profile') || pathname.includes('/admin')
    }, [pathname])

    const onCloseHandler = (popupState: boolean) => {
        if (!popupState && (!isSecurePage || (isSecurePage && isAuth))) {
            setShowLoginPopup(false)
        }
    }

    return (
        <>
            {children}
            <LoginDialog open={!isAuth && showLoginPopup} onOpenChange={onCloseHandler} showCloseButton={!isSecurePage} />
        </>
    )
}

export default LoginWrapper
//                  data-trigger-popup='login'
