import React from 'react'
import clsx from 'clsx'

interface CreateIconOptions {
    viewBox?: string
    path: React.ReactNode
    displayName?: string
    defaultProps?: React.SVGProps<SVGSVGElement>
}

interface IconProps extends React.SVGProps<SVGSVGElement> {
    color?: string
    className?: string
}

type IconComponent = React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>> & { displayName?: string }

export function createIcon({ viewBox = '0 0 24 24', path, displayName, defaultProps = {} }: CreateIconOptions): IconComponent {
    const Icon = React.forwardRef<SVGSVGElement, IconProps>(({ color = '', className, ...props }, ref) => {
        const fillClass = props.fill ? 'fill-current' : ''
        const strokeClass = props.stroke ? 'stroke-current' : ''
        const colorClass = color.startsWith('text-') ? color : `text-${color}`

        return (
            <svg
                ref={ref}
                viewBox={viewBox}
                className={clsx(fillClass, colorClass, strokeClass, className)}
                fill={props.fill || 'none'}
                stroke={props.stroke || 'none'}
                {...defaultProps}
                {...props}
            >
                {path}
            </svg>
        )
    })

    if (displayName) {
        Icon.displayName = displayName
    }

    return Icon as IconComponent
}
