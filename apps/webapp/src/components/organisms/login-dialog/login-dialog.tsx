'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ProviderTypeEnumerator } from '@g42-workspace/shared'
import { AppleIcon, Dialog, DialogContent, DialogTitle, FacebookIcon, GoogleIcon, LinkedInIcon, Loader, Typography } from '@components'
import { useSignUp } from '@hooks'

interface LoginDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    showCloseButton?: boolean
    nextUrl?: string
    hardRefresh?: boolean
}

export const LoginDialog: React.FC<LoginDialogProps> = ({ open, onOpenChange, showCloseButton, nextUrl, hardRefresh }) => {
    const [isProcessing, setIsProcessing] = useState(false)
    const { continueWithProvider } = useSignUp({
        isProcessing: setIsProcessing,
        nextUrl,
        hardRefresh
    })

    const providers = [
        {
            type: ProviderTypeEnumerator.GOOGLE,
            Icon: GoogleIcon
        },
        {
            type: ProviderTypeEnumerator.APPLE,
            Icon: AppleIcon
        },
        {
            type: ProviderTypeEnumerator.FACEBOOK,
            Icon: FacebookIcon
        },
        {
            type: ProviderTypeEnumerator.LINKEDIN,
            Icon: LinkedInIcon
        }
    ]

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className={`flex flex-col gap-4 overflow-y-auto w-[352px] bg-warm-white text-silicon-black`} showCloseButton={showCloseButton}>
                <DialogTitle className="text-center text-body font-medium">Continue With</DialogTitle>
                <div className="flex justify-center gap-2">
                    {isProcessing && <Loader className="absolute inset-0 bg-background/50 p-12 z-[1]" />}
                    {providers.map(({ type, Icon }) => (
                        <div
                            key={type}
                            className={`flex items-center gap-4 bg-silicon-black/5 rounded-2xl p-4 cursor-pointer ${isProcessing ? 'filter grayscale opacity-50 pointer-events-none' : ''}`}
                            onClick={() => {
                                if (!isProcessing) {
                                    !isProcessing && continueWithProvider(type, onOpenChange)
                                }
                            }}
                        >
                            <Icon />
                        </div>
                    ))}
                </div>
                <Typography variant="content" className="text-center">
                    By signing up to the G42 Helmetverse competition you agree to our
                    <br />
                    <Link href="/terms" className="underline" target="_blank" rel="noopener noreferrer">
                        Terms & Conditions
                    </Link>{' '}
                    &{' '}
                    <Link href="/privacy" className="underline" target="_blank" rel="noopener noreferrer">
                        Privacy Policy
                    </Link>
                </Typography>
            </DialogContent>
        </Dialog>
    )
}
