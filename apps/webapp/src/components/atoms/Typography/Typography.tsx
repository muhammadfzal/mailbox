import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@utils'

const weightVariants = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold',
    inherit: 'font-w-inherit'
}

const styleVariants = {
    normal: 'not-italic',
    italic: 'italic'
}

const decorationVariants = {
    none: 'no-underline',
    underline: 'underline',
    lineThrough: 'line-through'
}

const transformVariants = {
    none: 'normal-case',
    uppercase: 'uppercase',
    lowercase: 'lowercase',
    capitalize: 'capitalize'
}

const typographyVariants = () =>
    cva('', {
        variants: {
            variant: {
                headline: 'text-headline-mobile md:text-headline',
                headline2: 'text-headline2-mobile md:text-headline2',
                emphasis: 'text-emphasis-mobile md:text-emphasis',
                body: 'text-body',
                content: 'text-content',
                button: 'text-button'
            },
            weight: weightVariants,
            style: styleVariants,
            decoration: decorationVariants,
            transform: transformVariants
        },
        defaultVariants: {
            variant: `body`,
            weight: 'normal',
            style: 'normal',
            decoration: 'none',
            transform: 'none'
        }
    })

interface TypographyProps extends React.ComponentPropsWithoutRef<React.ElementType>, VariantProps<ReturnType<typeof typographyVariants>> {
    as?: React.ElementType
    children?: React.ReactNode
}

export const Typography: React.FC<TypographyProps> = ({
    as: Component = 'p',
    variant,
    weight,
    style,
    decoration,
    transform,
    gradient = false,
    children,
    className = '',
    ...props
}) => {
    const computedTypographyVariants = typographyVariants()

    return React.createElement(
        Component as React.ElementType,
        {
            className: cn(
                computedTypographyVariants({
                    variant,
                    weight,
                    style,
                    decoration,
                    transform,
                    className
                })
            ),
            ...props
        },
        children
    )
}
