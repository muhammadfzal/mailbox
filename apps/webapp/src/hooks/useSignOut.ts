'use client'

import { useMutation } from '@apollo/client'
// import { LOGOUT } from '@libs/graphql';
import { signOut } from 'next-auth/react'
import { useCallback } from 'react'
import { useRouter } from 'next/navigation'

export function useSignOut(redirectUrl = '/') {
    const router = useRouter()
    // const [logoutUser] = useMutation(LOGOUT);

    const logoutUserFunction = useCallback(async () => {
        // await logoutUser();
        await signOut().then(() => router.push(redirectUrl))
    }, [])

    return { logoutUserFunction }
}
