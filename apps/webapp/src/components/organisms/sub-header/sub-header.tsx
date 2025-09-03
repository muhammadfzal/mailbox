'use client'

import React, { ReactNode, useEffect, useState } from 'react'

interface SubHeaderProps {
    children: ReactNode
}

export const SubHeader: React.FC<SubHeaderProps> = ({ children }) => {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 10)
        }

        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <div
            className={`w-full z-[11] px-4 lg:px-16 py-2.5 fixed top-[--header-height] transition-all duration-300 backdrop-blur-3xl ${scrolled ? 'bg-white/20 dark:bg-black/20' : 'bg-white dark:bg-black'}`}
        >
            {children}
        </div>
    )
}
