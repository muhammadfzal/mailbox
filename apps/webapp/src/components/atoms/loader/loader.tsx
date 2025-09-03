'use client'

import React, { useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import { useMountedTheme } from '@hooks'
import { cn } from '@utils'

interface LoaderProps {
    className?: string
}

export const Loader: React.FC<LoaderProps> = ({ className = '' }) => {
    const [animationData, setAnimationData] = useState<any>(null)
    const { currentTheme } = useMountedTheme()

    useEffect(() => {
        const animationPath = `/images/${currentTheme === 'dark' ? 'dark' : 'light'}/loader.json`

        fetch(animationPath)
            .then((res) => res.json())
            .then((data) => {
                setAnimationData(data)
            })
    }, [currentTheme])
    return (
        <div className={cn('h-full w-full flex items-center justify-center', className)}>
            <Lottie animationData={animationData} style={{ height: 200, width: 200, maxWidth: '100%', maxHeight: '100%' }} loop={true} autoplay={true} />
        </div>
    )
}
