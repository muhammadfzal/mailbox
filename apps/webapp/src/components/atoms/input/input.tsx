import * as React from 'react'
import { cn } from '@utils'

function Input({ className, type, onKeyDown, ...props }: React.ComponentProps<'input'>) {
    const isNumber = type === 'number'

    React.useEffect(() => {
        if (isNumber) {
            const handleWheel = (e: WheelEvent) => {
                e.preventDefault()
            }

            const inputElements = document.querySelectorAll('input[type="number"]')
            inputElements.forEach((input) => {
                input.addEventListener('wheel', handleWheel as EventListener, {
                    passive: false
                })
            })

            return () => {
                inputElements.forEach((input) => {
                    input.removeEventListener('wheel', handleWheel as EventListener)
                })
            }
        }
    }, [isNumber])

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (isNumber && ['e', 'E', '+', '-'].includes(e.key)) {
            e.preventDefault()
        }

        if (onKeyDown) {
            onKeyDown(e)
        }
    }

    return (
        <input
            type={type}
            data-slot="input"
            className={cn(
                'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground border-transparent flex h-[52px] w-full min-w-0 rounded-full border bg-foreground/5 px-4 py-1 text-body shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-body',
                'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
                className
            )}
            onKeyDown={handleKeyDown}
            {...props}
        />
    )
}

export { Input }
