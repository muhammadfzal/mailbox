'use client'

import React, { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { Header } from '@components'

interface LayoutProps {
    children: ReactNode
    gradient?: boolean
}

const noGradientRoutes = ['/entries', '/about']

export const Layout: React.FC<LayoutProps> = ({ children, gradient = true }) => {
    const pathname = usePathname()

    const isNoGradientRoute = noGradientRoutes.some((route) => pathname === route)

    const shouldShowGradient = isNoGradientRoute ? false : gradient

    return (
        <>
            <Header noGradient={!shouldShowGradient} className={!shouldShowGradient ? 'bg-background' : ''} />
            <div className={`relative ${shouldShowGradient ? 'bg-linear-(--gradient-background) text-warm-white' : ''}`}>
                <div
                    className={`min-h-dvh pt-(--header-height) bg-no-repeat bg-bottom md:bg-size-[100%_auto] ${shouldShowGradient ? 'bg-[url(/images/light/grid-bg.svg)] dark:bg-[url(/images/dark/grid-bg.svg)]' : ''}`}
                >
                    {shouldShowGradient && (
                        <>
                            <div className="dark:hidden absolute inset-0 bg-linear-(--gradient-background2)"></div>
                            <div className="hidden dark:block absolute inset-0">
                                <svg width="1280" height="707" viewBox="0 0 1280 707" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                    <g clipPath="url(#clip0_5_46)">
                                        <g filter="url(#filter0_f_5_46)">
                                            <ellipse cx="1232.87" cy="285.927" rx="336.202" ry="209.481" fill="#161A16" />
                                        </g>
                                        <g filter="url(#filter1_f_5_46)">
                                            <ellipse cx="483.502" cy="283.636" rx="272.169" ry="184.519" fill="#324134" />
                                        </g>
                                        <g filter="url(#filter2_f_5_46)">
                                            <ellipse
                                                cx="114.509"
                                                cy="706.328"
                                                rx="645.56"
                                                ry="105.838"
                                                transform="rotate(-3.39175 114.509 706.328)"
                                                fill="#121512"
                                            />
                                        </g>
                                        <g filter="url(#filter3_f_5_46)">
                                            <ellipse cx="1520.86" cy="755.004" rx="659.272" ry="401.312" fill="#181D18" />
                                        </g>
                                    </g>
                                    <defs>
                                        <filter
                                            id="filter0_f_5_46"
                                            x="667.468"
                                            y="-152.754"
                                            width="1130.8"
                                            height="877.363"
                                            filterUnits="userSpaceOnUse"
                                            colorInterpolationFilters="sRGB"
                                        >
                                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                            <feGaussianBlur stdDeviation="114.6" result="effect1_foregroundBlur_5_46" />
                                        </filter>
                                        <filter
                                            id="filter1_f_5_46"
                                            x="-17.8671"
                                            y="-130.083"
                                            width="1002.74"
                                            height="827.437"
                                            filterUnits="userSpaceOnUse"
                                            colorInterpolationFilters="sRGB"
                                        >
                                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                            <feGaussianBlur stdDeviation="114.6" result="effect1_foregroundBlur_5_46" />
                                        </filter>
                                        <filter
                                            id="filter2_f_5_46"
                                            x="-681.951"
                                            y="441.953"
                                            width="1592.92"
                                            height="528.75"
                                            filterUnits="userSpaceOnUse"
                                            colorInterpolationFilters="sRGB"
                                        >
                                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                            <feGaussianBlur stdDeviation="76" result="effect1_foregroundBlur_5_46" />
                                        </filter>
                                        <filter
                                            id="filter3_f_5_46"
                                            x="417.185"
                                            y="-90.7079"
                                            width="2207.34"
                                            height="1691.42"
                                            filterUnits="userSpaceOnUse"
                                            colorInterpolationFilters="sRGB"
                                        >
                                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                            <feGaussianBlur stdDeviation="222.2" result="effect1_foregroundBlur_5_46" />
                                        </filter>
                                    </defs>
                                </svg>
                            </div>
                        </>
                    )}
                    <div className="relative">{children}</div>
                </div>
            </div>
        </>
    )
}
