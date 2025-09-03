'use client'

import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import Lottie from 'lottie-react'
import { useMountedTheme } from '@hooks'

type LoaderType = 'initial' | 'out' | 'in' | null

const INITIAL_LOADER_TIMEOUT = 3800
const EXIT_LOADER_TIMEOUT = 3800
const ENTRY_LOADER_TIMEOUT = 3800

function getLoaderPath(type: LoaderType, theme: string) {
    if (type === 'initial') {
        return theme === 'dark' ? '/images/dark/loader.json' : '/images/light/loader.json'
    }
    if (type === 'out') {
        return theme === 'dark' ? '/images/dark/loader.json' : '/images/light/loader.json'
    }
    if (type === 'in') {
        return theme === 'dark' ? '/images/dark/loader.json' : '/images/light/loader.json'
    }
    return '/images/light/loader.json'
}

export function RouteTransitionProvider({ children, disableExitLoader = true }: { children: React.ReactNode; disableExitLoader?: boolean }) {
    const pathname = usePathname()
    const router = useRouter()
    const { currentTheme } = useMountedTheme()
    const [loaderType, setLoaderType] = useState<LoaderType>('initial')
    const [showLoader, setShowLoader] = useState(true)
    const [showChildren, setShowChildren] = useState(false)
    const [animationData, setAnimationData] = useState<any>(null)
    const prevPathRef = useRef<string | null>(null)
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        let ignore = false
        const path = getLoaderPath(loaderType, currentTheme || 'light')
        fetch(path)
            .then((res) => res.json())
            .then((data) => {
                if (!ignore) setAnimationData(data)
            })
        return () => {
            ignore = true
        }
    }, [loaderType, currentTheme])

    useEffect(() => {
        setLoaderType('initial')
        setShowLoader(true)
        setShowChildren(false)

        timeoutRef.current = setTimeout(() => {
            setShowLoader(false)
            setShowChildren(true)
            prevPathRef.current = pathname
            if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('app-loader-finished'))
            }
        }, INITIAL_LOADER_TIMEOUT)

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (prevPathRef.current === null) {
            return
        }
        if (pathname === prevPathRef.current) {
            return
        }

        if (disableExitLoader) {
            setLoaderType('in')
            setShowLoader(true)
            setShowChildren(false)

            timeoutRef.current = setTimeout(() => {
                setShowLoader(false)
                setShowChildren(true)
                prevPathRef.current = pathname
                if (typeof window !== 'undefined') {
                    window.dispatchEvent(new Event('app-loader-finished'))
                }
            }, ENTRY_LOADER_TIMEOUT)
        } else {
            setLoaderType('out')
            setShowLoader(true)
            setShowChildren(false)

            timeoutRef.current = setTimeout(() => {
                setLoaderType('in')
                setShowLoader(true)
                setShowChildren(false)

                timeoutRef.current = setTimeout(() => {
                    setShowLoader(false)
                    setShowChildren(true)
                    prevPathRef.current = pathname
                    if (typeof window !== 'undefined') {
                        window.dispatchEvent(new Event('app-loader-finished'))
                    }
                }, ENTRY_LOADER_TIMEOUT)
            }, EXIT_LOADER_TIMEOUT)
        }

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
        }
    }, [pathname, disableExitLoader])

    return (
        <div className="relative">
            {showLoader && animationData && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
                    <Lottie
                        animationData={animationData}
                        loop
                        style={{
                            width: 200,
                            height: 200,
                            maxHeight: '100%',
                            maxWidth: '100%'
                        }}
                    />
                </div>
            )}

            {<div className={showLoader && !showChildren ? 'opacity-0 pointer-events-none' : 'opacity-100'}>{children}</div>}
        </div>
    )
}
