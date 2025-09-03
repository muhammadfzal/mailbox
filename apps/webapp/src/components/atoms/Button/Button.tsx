import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@utils'

const buttonVariants = cva(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-button font-medium transition-colors focus-visible:outline-none cursor-pointer focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 transition-all ease-in-out',
    {
        variants: {
            variant: {
                default: 'bg-primary rounded-full uppercase backdrop-blur-[5px] [color:var(--silicon-black)] text-button hover:bg-primary font-bold',
                primary: 'bg-primary rounded-full text-primary-foreground font-bold uppercase hover:bg-primary/90',
                destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
                outline:
                    'bg-warn-white border-[3px] border-silicon-black rounded-full text-primary-foreground font-bold uppercase hover:bg-silicon-black hover:text-warm-white',
                secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
                ghost: 'hover:bg-accent hover:text-accent-foreground',
                link: 'text-primary underline-offset-4 hover:underline',
                input: 'bg-foreground/5 text-body rounded-full'
            },
            size: {
                default: 'h-[42px] px-[1.592rem] -indent-px py-3',
                sm: 'h-8 rounded-md px-3 text-xs',
                md: 'h-[30px] px-[1rem] -indent-px py-[0.625rem]',
                lg: 'h-10 rounded-md px-8',
                input: 'h-[52px] px-4 py-2',
                icon: 'h-9 w-9'
            }
        },
        defaultVariants: {
            variant: 'primary',
            size: 'md'
        }
    }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
})
Button.displayName = 'Button'

export { Button, buttonVariants }
