'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
    Button,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    InstagramIcon,
    Typography,
    XLogoIcon,
    YoutubeIcon
} from '@components'
import { useMountedTheme } from '@hooks'
import { cn } from '@utils'
// import { LOGOUT, refreshClient } from '@libs/graphql';
import { signOut } from 'next-auth/react'
import { useAuthState, useUserState } from '@store'
import { UserRound } from 'lucide-react'

interface HeaderProps {
    className?: string
    noGradient?: boolean
}

interface NavItem {
    href: string
    label: string
    external?: boolean
}

const navItems: NavItem[] = [
    { href: '/entries', label: 'Entries' },
    { href: '/leaderboard', label: 'LeaderBoard' },
    { href: '/about', label: 'About' },
    { href: '/prizes', label: 'Prizes' }
    // { href: '/analytics', label: 'Analytics' },
]

const NavLink: React.FC<NavItem> = ({ href, label, external }) => {
    const pathname = usePathname()
    const isActive = pathname.split('/')[1] === href.split('/')[1]

    return (
        <Link
            href={href}
            {...(external && {
                passHref: true,
                rel: 'noopener noreferrer',
                target: '_blank'
            })}
        >
            <Typography as="span" className={`text-[0.938rem]/[2.125rem] uppercase`} weight={isActive ? 'bold' : 'medium'}>
                {label}
            </Typography>
        </Link>
    )
}

const getFormattedName = (userName: string | undefined): string => {
    if (!userName) {
        return 'G42'
    }

    try {
        const nameParts = userName.trim().split(' ')

        if (nameParts.length === 1) {
            if (nameParts[0].length === 1) {
                return nameParts[0].toUpperCase()
            }
            return (nameParts[0][0] + nameParts[0].slice(-1)).toUpperCase()
        }

        return (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
    } catch {
        return 'G42'
    }
}

export const Header: React.FC<HeaderProps> = ({ className, noGradient }) => {
    const { mounted, currentTheme } = useMountedTheme()
    const [isNavOpen, setIsNavOpen] = useState(false)
    const [hasScrolled, setHasScrolled] = useState(false)
    const pathname = usePathname()
    const router = useRouter()
    const isAuth = useAuthState((state) => state.isAuth)
    const isAdmin = useAuthState((state) => state.isAdmin)
    const userAvatar = useUserState((state) => state.avatar)
    const userName = useUserState((state) => state.name)
    const formattedName = useMemo(() => getFormattedName(userName), [userName])

    const toggleNavbar = () => setIsNavOpen((prev) => !prev)

    useEffect(() => {
        const handleScroll = () => setHasScrolled(window.scrollY > 90)

        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    useEffect(() => {
        setIsNavOpen(false)
    }, [pathname])

    if (!mounted) return null

    const logoSrc = `/images/${currentTheme === 'dark' || !noGradient ? 'dark' : 'light'}/logo.svg`
    const dividerSrc = `/images/${currentTheme === 'dark' || !noGradient ? 'dark' : 'light'}/logo-divider.svg`
    const uaeLogoSrc = `/images/${currentTheme === 'dark' || !noGradient ? 'dark' : 'light'}/uae-logo.png`
    const metLogoSrc = `/images/${currentTheme === 'dark' || !noGradient ? 'dark' : 'light'}/met-logo.png`

    async function logout() {
        try {
            // await refreshClient.mutate({
            //   mutation: LOGOUT,
            // });
            await signOut({ redirectTo: '/' })
        } catch (error) {
            console.error('Logout error:', error)
        }
    }

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 w-full transition-all ease-in-out duration-300 z-20 px-4 lg:px-16 py-2.5',
                !noGradient ? 'text-warm-white' : '',
                isNavOpen ? 'max-lg:h-svh' : '',
                className
            )}
        >
            <div className="relative z-20 flex justify-between h-11 rounded-full">
                <div className="flex gap-3 lg:gap-4 items-center">
                    <div className="w-[32px] lg:w-[39px]">
                        <Link href="/">
                            <Image priority={true} src={logoSrc} alt="g42logo" width={0} height={0} style={{ width: '100%', height: 'auto' }} />
                        </Link>
                    </div>
                    <div className="w-[13px] lg:w-[17px]">
                        <Image priority={true} src={dividerSrc} alt="divider" width={0} height={0} style={{ width: '100%', height: 'auto' }} />
                    </div>
                    <div className="w-[23px] lg:w-[29px]">
                        <Link href="/">
                            <Image priority={true} src={uaeLogoSrc} alt="uaelogo" width={0} height={0} style={{ width: '100%', height: 'auto' }} unoptimized />
                        </Link>
                    </div>
                    <div className="w-[13px] lg:w-[17px]">
                        <Image priority={true} src={dividerSrc} alt="divider" width={0} height={0} style={{ width: '100%', height: 'auto' }} />
                    </div>
                    <div className="w-[51px] lg:w-[68px]">
                        <Link href="/">
                            <Image priority={true} src={metLogoSrc} alt="metlogo" width={0} height={0} style={{ width: '100%', height: 'auto' }} unoptimized />
                        </Link>
                    </div>
                </div>
                <div className="flex items-center gap-4 md:gap-12">
                    <nav className="hidden lg:flex lg:items-center">
                        <ul className="flex flex-row gap-12">
                            {navItems.map(({ href, label, external }) => (
                                <li key={href}>
                                    <NavLink href={href} label={label} external={external} />
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <Button
                        onClick={toggleNavbar}
                        className="relative bg-transparent hover:bg-transparent shadow-none lg:hidden group w-[24px] h-[24px] flex p-0 items-center justify-center cursor-pointer"
                        aria-label={isNavOpen ? 'Close Menu' : 'Open Menu'}
                    >
                        <div className="relative w-4 h-3 flex flex-col justify-between items-center">
                            <span
                                className={`block h-0.5 w-full ${!noGradient ? 'bg-warm-white' : 'bg-foreground'} transition-all duration-300 ${
                                    isNavOpen ? 'rotate-45 translate-y-[5px]' : ''
                                }`}
                            ></span>
                            <span
                                className={`block h-0.5 w-full ${!noGradient ? 'bg-warm-white' : 'bg-foreground'} transition-all duration-300 ${
                                    isNavOpen ? 'opacity-0' : ''
                                }`}
                            ></span>
                            <span
                                className={`block h-0.5 w-full ${!noGradient ? 'bg-warm-white' : 'bg-foreground'} transition-all duration-300 ${
                                    isNavOpen ? '-rotate-45 -translate-y-[5px]' : ''
                                }`}
                            ></span>
                        </div>
                    </Button>
                    {isAuth ? (
                        <div className="flex items-center gap-4">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild className="cursor-pointer">
                                    <Avatar className="size-11">
                                        <AvatarImage src={userAvatar} />
                                        <AvatarFallback>{formattedName}</AvatarFallback>
                                    </Avatar>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => logout()}>Logout</DropdownMenuItem>
                                    {isAdmin && <DropdownMenuItem onClick={() => router.push('/admin')}>Admin Dashboard</DropdownMenuItem>}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    ) : (
                        <Button
                            data-trigger-popup="login"
                            className={`${noGradient ? 'text-background bg-foreground' : 'bg-warm-white'} ring-0 outline-0 border-0 shadow-none w-11 h-11`}
                            size="icon"
                        >
                            <UserRound />
                        </Button>
                    )}
                </div>
            </div>
            <div
                className={`absolute inset-0 bg-background/10 bg-opacity-10 z-10 flex transition-opacity pb-4 pt-[64px] backdrop-blur-lg h-dvh ${
                    isNavOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                } duration-500 ease-in-out lg:hidden`}
            >
                <div className="p-4 flex-1 flex flex-col justify-between md:overflow-y-auto">
                    <div className="absolute inset-0" onClick={() => setIsNavOpen(false)}></div>
                    <ul className="flex flex-col items-center gap-4 p-8 bg-primary rounded-30 text-silicon-black relative z-1">
                        {navItems.map(({ href, label }) => (
                            <li key={href}>
                                <NavLink href={href} label={label} />
                            </li>
                        ))}
                        <li>
                            <div className="flex justify-center gap-4">
                                <Button
                                    asChild
                                    size="icon"
                                    className="w-[24px] text-silicon-black hover:text-silicon-black bg-transparent hover:bg-transparent [&_svg]:size-6"
                                >
                                    <Link href="https://www.instagram.com/g42ai?igsh=M3BhbnU5ODY3bHR2" target="_blank" rel="noopener noreferrer">
                                        <InstagramIcon />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="icon"
                                    className="w-[27px] text-silicon-black hover:text-silicon-black bg-transparent hover:bg-transparent [&_svg]:size-[27px]"
                                >
                                    <Link href="https://x.com/g42ai?s=21" target="_blank" rel="noopener noreferrer">
                                        <XLogoIcon />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="icon"
                                    className="w-[37px] text-silicon-black hover:text-silicon-black bg-transparent hover:bg-transparent [&_svg]:size-[37px]"
                                >
                                    <Link href="https://youtube.com/@g42ai?si=58HweX9zt9kFRAhQ" target="_blank" rel="noopener noreferrer">
                                        <YoutubeIcon />
                                    </Link>
                                </Button>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    )
}
