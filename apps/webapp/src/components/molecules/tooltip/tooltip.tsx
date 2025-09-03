import React from 'react'
import { TooltipAtom, TooltipContent, TooltipProvider, TooltipTrigger } from '@components'
import { Info } from 'lucide-react'

interface CustomTooltipProps {
    children?: React.ReactNode
    content: React.ReactNode
    className?: string
    align?: 'center' | 'start' | 'end' | undefined
}

export const Tooltip: React.FC<CustomTooltipProps> = ({ children = <Info />, content, align = 'center' }) => {
    return (
        <TooltipProvider>
            <TooltipAtom>
                <TooltipTrigger asChild>{children}</TooltipTrigger>
                <TooltipContent align={align}>{content}</TooltipContent>
            </TooltipAtom>
        </TooltipProvider>
    )
}
