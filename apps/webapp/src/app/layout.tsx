import './global.css'
import React from 'react'
import { HeaderWrapper } from '@lib'
import { PasswordProtection, RouteTransitionProvider, ThemeProvider, Toaster } from '@components'

// export const metadata = {
//   title: 'HELMETVERSE AI',
//   description:
//     'G42 powered GEN AI gives you the tools to design a helmet livery for UAE Team Emirates-XRG and a chance to WIN an exclusive prize package to the UAE Tour.',
//   icons: {
//     icon: '/favicon.svg',
//   },
// };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
                    <HeaderWrapper>
                        <PasswordProtection>
                            <RouteTransitionProvider>
                                {children}
                                <Toaster />
                            </RouteTransitionProvider>
                        </PasswordProtection>
                    </HeaderWrapper>
                </ThemeProvider>
            </body>
        </html>
    )
}
