'use client'

import { useEffect, useState } from 'react'
import { Loader, Typography } from '@components'

export default function AuthSuccessPage() {
    const [overtime, setOvertime] = useState(false)

    useEffect(() => {
        if (window.opener) {
            window.opener.postMessage('google-auth-success', '*')
            window.close()
        }

        setTimeout(() => {
            setOvertime(true)
        }, 10000)
    }, [])

    return (
        <div className="flex flex-col items-center justify-center h-[80vh] w-full">
            <Loader />
            <div></div>
            <Typography className={'flex flex-col px-[10%] text-center'}>
                {!overtime ? (
                    <>
                        <p>Authenticating...</p>
                        <br />
                        <p>Please wait while we redirect you...</p>
                    </>
                ) : (
                    <>
                        <p>Authentication failed.</p>
                        <br />
                        <p>Please close this window and try again.</p>
                    </>
                )}
            </Typography>
        </div>
    )
}
