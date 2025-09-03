'use client'

import { Providers } from '../index'
import React, { useCallback, useEffect, useState } from 'react'

export default function HeaderWrapper({ children }: { children: React.ReactNode }) {
    const [headerInfo, setHeaderInfo] = useState(undefined)
    const [isFetching, setIsFetching] = useState(false)

    const fetchHeaderInfo = useCallback(async () => {
        if (isFetching) return
        setIsFetching(true)
        try {
            const res = await fetch('/api/handler')
            const data = await res.json()
            setHeaderInfo(data?.headerInfo || undefined)
        } catch (error) {
            console.error('Error fetching header info:', error)
        } finally {
            setIsFetching(false)
        }
    }, [isFetching])

    useEffect(() => {
        !isFetching && fetchHeaderInfo()

        const handleRefreshEvent = () => {
            !isFetching && fetchHeaderInfo()
        }

        window.addEventListener('header-info-refresh', handleRefreshEvent)

        return () => {
            window.removeEventListener('header-info-refresh', handleRefreshEvent)
        }
    }, [])

    return <Providers headerInfo={headerInfo}>{children}</Providers>
}
