'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation } from '@apollo/client'
import {
    Button,
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    FacebookIcon,
    LinkedInIcon,
    MailIcon,
    RedditIcon,
    Typography,
    WhatsAppIcon,
    XIcon
} from '@components'
// import { RECORD_SHARE_EVENT } from '@libs/graphql';

interface ShareComponentProps {
    title?: string
    description?: string
    hashtags?: string[]
    className?: string
    buttonText?: string
    disabled?: boolean
    entryId?: string
}

interface SocialPlatform {
    name: string
    icon: React.ReactNode
    getUrl: (url: string, title: string, description: string, hashtags: string[]) => string
}

export const ShareDialog: React.FC<ShareComponentProps> = ({
    title = typeof document !== 'undefined' ? document?.title || 'Check this out!' : 'Check this out!',
    description = 'Interesting content worth sharing',
    hashtags = [],
    className = '',
    buttonText = 'Share',
    disabled = false,
    entryId
}) => {
    const [currentUrl, setCurrentUrl] = useState<string>('')
    const [copied, setCopied] = useState<boolean>(false)
    const [isOpen, setIsOpen] = useState<boolean>(false)
    // const [recordShareEvent] = useMutation(RECORD_SHARE_EVENT);

    const pageTitle = useMemo(() => {
        return title || (typeof document !== 'undefined' ? document?.title : '') || 'Interesting content'
    }, [title])

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setCurrentUrl(window.location.href)
        }
    }, [])

    const socialPlatforms: SocialPlatform[] = [
        {
            name: 'X',
            icon: <XIcon />,
            getUrl: (url, title, description, hashtags) => {
                const text = `${title} - ${description}`
                const hashtagString = hashtags.length > 0 ? hashtags.map((tag) => `#${tag}`).join(' ') : ''
                const tweetText = `${text} ${hashtagString}`.trim()
                return `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(tweetText)}`
            }
        },
        {
            name: 'Facebook',
            icon: <FacebookIcon />,
            getUrl: (url, title, description) => {
                return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title + ' - ' + description)}`
            }
        },
        {
            name: 'LinkedIn',
            icon: <LinkedInIcon />,
            getUrl: (url, title, description) => {
                return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(description)}`
            }
        },
        {
            name: 'WhatsApp',
            icon: <WhatsAppIcon />,
            getUrl: (url, title, description) => {
                const text = `${title} - ${description} ${url}`
                return `https://wa.me/?text=${encodeURIComponent(text)}`
            }
        },
        {
            name: 'Reddit',
            icon: <RedditIcon />,
            getUrl: (url, title) => {
                return `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`
            }
        },
        {
            name: 'Email',
            icon: <MailIcon />,
            getUrl: (url, title, description) => {
                const subject = encodeURIComponent(title)
                const body = encodeURIComponent(`${description}\n\n${url}`)
                return `mailto:?subject=${subject}&body=${body}`
            }
        }
    ]

    const handleShare = useCallback(
        (platform: SocialPlatform) => {
            const shareUrl = platform.getUrl(currentUrl, pageTitle, description, hashtags)

            if (entryId && platform) {
                try {
                    // recordShareEvent({
                    //   variables: {
                    //     entry_id: entryId,
                    //     platform: platform.name.toUpperCase(),
                    //   },
                    //   onError: (error) => {
                    //     console.log('Failed to record share event:', error);
                    //   }
                    // });
                } catch (error) {
                    console.log('Failed to record share event:', error)
                }
            }

            // Open the share URL in a new window
            window.open(shareUrl, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes')
        },
        [currentUrl, pageTitle, description, hashtags, entryId]
    )

    const handleCopyUrl = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(currentUrl)
            setCopied(true)
        } catch {
            const textArea = document.createElement('textarea')
            textArea.value = currentUrl
            textArea.style.position = 'fixed'
            textArea.style.opacity = '0'
            document.body.appendChild(textArea)
            textArea.select()
            document.execCommand('copy')
            document.body.removeChild(textArea)
            setCopied(true)
        }

        setTimeout(() => setCopied(false), 3000)
    }, [currentUrl])

    return (
        <div className={className}>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild disabled={disabled}>
                    <Button aria-label="Share this page">{buttonText}</Button>
                </DialogTrigger>
                <DialogContent className={'flex flex-col gap-4 overflow-y-auto w-[352px] bg-warm-white text-silicon-black'}>
                    <DialogHeader>
                        <DialogTitle className="text-center text-body font-medium">Share</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-8">
                        <div className="grid grid-cols-4 gap-5 justify-items-center">
                            {socialPlatforms.map((platform) => (
                                <div key={platform.name} onClick={() => handleShare(platform)} className="flex flex-col gap-2 items-center cursor-pointer">
                                    <div className="bg-silicon-black/5 rounded-full h-14 w-14 flex justify-center items-center">{platform.icon}</div>
                                    <Typography className="text-[0.875rem]">{platform.name}</Typography>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center p-4 gap-2 bg-silicon-black/5 rounded-full">
                                <Typography as="div" variant="body" className="flex-1 truncate">
                                    {currentUrl}
                                </Typography>
                                <Button onClick={handleCopyUrl} aria-label="Copy URL to clipboard">
                                    {copied ? 'Copied!' : 'Copy'}
                                </Button>
                            </div>

                            {/* {copied && (
                <div className="text-sm text-green-600 font-medium flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  Link copied to clipboard!
                </div>
              )} */}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
