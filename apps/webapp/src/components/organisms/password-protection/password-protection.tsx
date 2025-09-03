'use client'

import React, { useEffect, useState } from 'react'
import { useLazyQuery } from '@apollo/client'
// import { VERIFY_DEV_PASSWORD } from '@libs/graphql';
import { useAuthState } from '@store'
import { Button } from '@components'
import Login from 'src/components/Login'

export const PasswordProtection = ({ children }: { children: React.ReactNode }) => {
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    // const [verifyPassword, { loading, data, error: queryError }] =
    //   useLazyQuery(VERIFY_DEV_PASSWORD);
    const { isDevAuth, setIsDevAuth } = useAuthState()
    const [viewPopup, setViewPopup] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!password.trim()) {
            setError('Password is required')
            return
        }
        // verifyPassword({ variables: { password } });
    }

    useEffect(() => {
        setViewPopup(!isDevAuth)
    }, [isDevAuth])

    // useEffect(() => {
    // //   if (!loading && data && !queryError) {
    // //     setError('');
    // //     setIsDevAuth(true);
    // //     setViewPopup(false);
    // //   } else if (!loading && !data && queryError) {
    // //     setError('Failed to verify, please try again.');
    // //   }
    // // }, [loading, data, queryError, setIsDevAuth]);

    return viewPopup ? <Login onLogin={() => {}} /> : children
}
