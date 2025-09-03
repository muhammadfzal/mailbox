import React, { ReactNode } from 'react'
import Image from 'next/image'
import { cn } from '@utils'
import { ImageOff } from 'lucide-react'
import { EntryStatusEnumerator } from '@g42-workspace/shared'

interface EntryDetailCardProps {
    src: string
    alt: string
    status?: EntryStatusEnumerator | undefined
    children?: ReactNode
    className?: string
    selected?: boolean
    onClick?: () => void
}

export const EntryDetailCard: React.FC<EntryDetailCardProps> = ({
    src = '',
    alt = 'Entry image',
    status,
    children,
    className = '',
    selected = false,
    onClick
}) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                'group shadow-card rounded-30 text-foreground hover:text-silicon-black',
                onClick ? 'cursor-pointer hover:shadow-card-green' : '',
                selected ? 'bg-primary' : 'bg-background hover:bg-warm-white',
                className
            )}
        >
            <div
                className={`relative aspect-square border-2 rounded-t-30 overflow-hidden ${
                    selected ? 'border-primary' : 'border-background group-hover:border-warm-white'
                }`}
            >
                {status && <div className="absolute z-[1] px-4 py-1 left-5 bottom-5 text-foreground shadow-lg bg-background/50 rounded-full">{status}</div>}
                {src ? (
                    <Image src={src} alt={alt} width={0} height={0} style={{ width: '100%', height: 'auto' }} unoptimized />
                ) : (
                    <div className="h-full w-full flex justify-center items-center bg-foreground/10">
                        <ImageOff />
                    </div>
                )}
            </div>
            {children}
        </div>
    )
}
