'use client'

import { useEffect, useState } from 'react'
import { DEFAULT_PAGE_SIZE_LIMIT, MOBILE_PAGE_SIZE_LIMIT, TABLET_PAGE_SIZE_LIMIT } from '@g42-workspace/shared'

export function useResponsiveLimit() {
    const [limit, setLimit] = useState(DEFAULT_PAGE_SIZE_LIMIT)

    useEffect(() => {
        const setBasedOnWidth = () => {
            const width = window.innerWidth
            if (width <= 640) setLimit(MOBILE_PAGE_SIZE_LIMIT)
            else if (width <= 1024) setLimit(TABLET_PAGE_SIZE_LIMIT)
            else setLimit(DEFAULT_PAGE_SIZE_LIMIT)
        }

        setBasedOnWidth()
        const debounce = setTimeout(setBasedOnWidth, 200)
        window.addEventListener('resize', setBasedOnWidth)
        return () => {
            clearTimeout(debounce)
            window.removeEventListener('resize', setBasedOnWidth)
        }
    }, [])

    return limit
}
