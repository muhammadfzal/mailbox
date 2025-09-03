'use client'

import { useEffect, useRef, useState } from 'react'
import Lottie from 'lottie-react'
import { Button, InstagramIcon, LoginDialog, Typography, XLogoIcon, YoutubeIcon } from '@components'
import { useMountedTheme } from '@hooks'
import { useAuthState, useUserState } from '@store'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Index() {
    const { mounted, currentTheme } = useMountedTheme()
    const [openDialog, setOpenDialog] = useState(false)
    const [animationData, setAnimationData] = useState<any>(null)
    const [startAnimations, setStartAnimations] = useState(false)
    const [animationKey, setAnimationKey] = useState(0)
    const isAuth = useAuthState((state) => state.isAuth)
    const entry = useUserState((state) => state.entry)
    const router = useRouter()
    const lottieRef = useRef<any>(null)
    const [loaderVisible, setLoaderVisible] = useState(true)

    // Fetch the correct animation JSON based on theme and device
    useEffect(() => {
        // const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        // const animationPath = isMobile
        //   ? `/images/${currentTheme === 'dark' ? 'dark' : 'light'}/helmet-animation-mobile.json`
        //   : `/images/${currentTheme === 'dark' ? 'dark' : 'light'}/helmet-animation.json`;

        const animationPath = `/images/dark/helmet-animation-mobile.json`

        setStartAnimations(false)

        fetch(animationPath)
            .then((res) => res.json())
            .then((data) => {
                setAnimationData(data)
                setAnimationKey((prev) => prev + 1)
            })
    }, [currentTheme])

    // Listen for loader finished event and start animation after 500ms
    useEffect(() => {
        const handleLoaderFinished = () => {
            setLoaderVisible(false)
            setTimeout(() => {
                setStartAnimations(true)
            }, 500)
        }
        window.addEventListener('app-loader-finished', handleLoaderFinished)
        return () => {
            window.removeEventListener('app-loader-finished', handleLoaderFinished)
        }
    }, [])

    // If theme changes and loader is not visible, restart animation
    useEffect(() => {
        if (!loaderVisible && animationData) {
            setStartAnimations(false)
            const timer = setTimeout(() => {
                setStartAnimations(true)
            }, 500)
            return () => clearTimeout(timer)
        }
    }, [animationData, loaderVisible])

    useEffect(() => {
        if (startAnimations && animationData && lottieRef.current) {
            lottieRef.current.stop()
            lottieRef.current.play()
        }
    }, [animationData, startAnimations])

    if (!mounted) return null

    return (
        <>
            <div className="px-4 md:px-8 lg:px-16 py-8 md:pt-[2.4375rem] md:pb-[4.875rem] h-[calc(100dvh_-_64px)] overflow-hidden">
                <div className="relative flex max-md:flex-col max-md:gap-6 gap-10 h-full justify-center md:items-center md:max-w-[1280px] md:mx-auto">
                    <div className="relative md:-top-6 w-[730px] md:p-10 md:w-[730px] md:flex-1 max-w-full">
                        {animationData && (
                            <>
                                <Lottie lottieRef={lottieRef} animationData={animationData} loop={false} autoplay={false} className="w-full" />
                            </>
                        )}
                    </div>
                    <div
                        key={animationKey}
                        className={`flex flex-col gap-4 lg:max-w-[524px] md:h-full justify-center md:gap-6 md:flex-1 ${startAnimations ? 'animate-opacity delay-[733.33ms]' : 'opacity-0'}`}
                    >
                        <Typography as={'h1'} variant={'headline'} weight={'bold'} className="-ml-[0.25rem]">
                            {['WELCOME', 'TO THE', 'HELMETVERSE'].map((word, i) => {
                                const delayClasses = ['delay-[733.33ms]', 'delay-[800ms]', 'delay-[866.66ms]']
                                return (
                                    <span key={word} className="block overflow-hidden">
                                        <span key={animationKey} className={`relative block ${startAnimations ? `animate-unveil ${delayClasses[i]}` : ''}`}>
                                            {word}
                                        </span>
                                    </span>
                                )
                            })}
                        </Typography>
                        <Typography
                            weight={'light'}
                            className={`text-[1rem]/[1.25rem] md:text-[1.125rem]/[1.25rem] text-justify ${startAnimations ? 'animate-unveil delay-[866.66ms]' : ''}`}
                        >
                            G42-powered GEN AI gives you the tools to design a helmet livery for UAE Team Emirates–XRG, and the chance to win an exclusive prize
                            package to the UAE Tour.
                        </Typography>
                        <div>
                            <Button
                                key={animationKey}
                                className={`relative overflow-hidden p-0 w-[200px] ${startAnimations ? 'animate-button delay-[733.33ms]' : ''}`}
                                variant="default"
                                size="default"
                                onClick={() => {
                                    if (!isAuth) setOpenDialog(true)
                                    else if (entry?.id) router.push(`/entries/${entry.id}`)
                                    else router.push('/creator')
                                }}
                            >
                                <span
                                    className={`flex justify-start w-full relative -left-[200%] ${
                                        startAnimations ? 'animate-button-text delay-[733.33ms]' : ''
                                    }`}
                                >
                                    {[...Array(3)].map((_, i) => (
                                        <span key={i} className="flex-[0_0_100%]">
                                            {entry?.id ? 'View Entry' : 'Design Now'}
                                        </span>
                                    ))}
                                </span>
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="max-md:hidden absolute left-4 md:left-8 bottom-4 md:bottom-8 px-4 py-2 text-warm-white rounded-2xl bg-foreground/10 flex items-center gap-4">
                    <Typography variant="content" weight="light">
                        Follow the Helmetverse journey
                    </Typography>
                    <div className="flex gap-4">
                        <Button asChild size="icon" className="w-[24px] text-warm-white hover:text-primary bg-transparent hover:bg-transparent [&_svg]:size-6">
                            <Link href="https://www.instagram.com/g42ai?igsh=M3BhbnU5ODY3bHR2" target="_blank" rel="noopener noreferrer">
                                <InstagramIcon />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="icon"
                            className="w-[27px] text-warm-white hover:text-primary bg-transparent hover:bg-transparent [&_svg]:size-[27px]"
                        >
                            <Link href="https://x.com/g42ai?s=21" target="_blank" rel="noopener noreferrer">
                                <XLogoIcon />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="icon"
                            className="w-[37px] text-warm-white hover:text-primary bg-transparent hover:bg-transparent [&_svg]:size-[37px]"
                        >
                            <Link href="https://youtube.com/@g42ai?si=58HweX9zt9kFRAhQ" target="_blank" rel="noopener noreferrer">
                                <YoutubeIcon />
                            </Link>
                        </Button>
                    </div>
                </div>
                <LoginDialog open={openDialog} onOpenChange={setOpenDialog} nextUrl={entry?.id ? `/entries/${entry.id}` : '/creator'} />
            </div>
        </>
    )
}
