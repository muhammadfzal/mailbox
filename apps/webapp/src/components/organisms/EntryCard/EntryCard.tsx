'use client'

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import { Button, Skeleton, Spinner, ThumbsUpIcon } from '@components'
import { EntryCardProps } from '@g42-workspace/shared'
import { useAuthState, useUserState } from '@store'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const EntryCard: React.FC<EntryCardProps> = ({ entry, castVoteCallback, uncastVoteCallback, isLoading }) => {
    const isAuth = useAuthState((state) => state.isAuth)
    const normal_voted = useUserState((state) => state.normal_voted)
    const viewerId = useUserState((state) => state.id)
    const router = useRouter()
    const [imageLoaded, setImageLoaded] = useState(false)

    const voteAllowed = useMemo(() => {
        return isAuth && !isLoading && !normal_voted && entry?.user?.id !== viewerId && (entry?.userVoted || !normal_voted)
    }, [isAuth, isLoading, normal_voted, entry, viewerId])

    return (
        <div
            className="relative w-full aspect-square group overflow-hidden flex items-center justify-center"
            onClick={() => router.push(`/entries/${entry.id}`)}
        >
            {/* Blurred image background (on hover) */}
            <Image
                src={entry.image_url_signed || ''}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover scale-105 blur-lg transition-all duration-300 z-0"
            />

            <div
                className={`relative z-10 bg-[#0f0f0f]/80 w-full h-full flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${imageLoaded ? 'group-hover:w-[84.47%] group-hover:h-[81.50%] group-hover:p-[8px] group-hover:rounded-30 group-hover:gap-[8px] cursor-pointer' : ''}`}
            >
                {entry?.user?.id === viewerId && (
                    <div
                        className={`absolute top-6 left-1/2 -translate-x-1/2 bg-background rounded-full px-5 py-[5px] whitespace-nowrap text-body text-foreground -tracking-[0.05rem] transition-opacity duration-1000 z-[1] max-w-full`}
                    >
                        {`Your entry has ${entry.votesTotalCount} vote${entry.votesTotalCount !== 1 ? 's' : ''}`}
                    </div>
                )}
                {!imageLoaded && <Skeleton className="absolute inset-0 w-full h-full z-20 rounded-none border" />}

                <Image
                    src={entry.image_url_signed || ''}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    alt={`Helmet by ${entry.user?.name || 'Unknown'}`}
                    priority
                    onLoad={() => setImageLoaded(true)}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 rounded-[inherit] cursor-pointer${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                />
                {imageLoaded && entry?.user?.id !== viewerId && (
                    <Button
                        data-trigger-popup="login"
                        onClick={(e) => {
                            e.stopPropagation()
                            if (isLoading) return
                            if (entry?.userVoted) {
                                uncastVoteCallback(entry.id)
                            } else if (voteAllowed) {
                                castVoteCallback(entry.id)
                            } else if (normal_voted) {
                                return toast('You have already voted.')
                            } else if (entry?.user?.id === viewerId) {
                                return toast('You cannot vote on your own entry.')
                            }
                        }}
                        disabled={isLoading}
                        className={`absolute z-[1] hover:bg-primary left-5 bottom-5 text-foreground font-light disabled:pointer-events-auto disabled:opacity-100 disabled:hover:bg-background/50 shadow-lg ${entry?.userVoted ? 'bg-primary' : 'bg-background/50'} ${entry?.user?.id === viewerId ? 'cursor-not-allowed' : ''}`}
                    >
                        {isLoading ? (
                            <Spinner size="24px" color="#ffffff" />
                        ) : (
                            <>
                                <ThumbsUpIcon />
                                <span>{entry.votesTotalCount}</span>
                            </>
                        )}
                    </Button>
                )}
            </div>
        </div>
    )
}

export default React.memo(EntryCard)
