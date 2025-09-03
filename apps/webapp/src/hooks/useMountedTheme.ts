import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'

export function useMountedTheme() {
    const { theme, resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const currentTheme = theme === 'system' ? resolvedTheme : theme

    return { mounted, currentTheme }
}
