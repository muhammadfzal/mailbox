import React from 'react'
import Image from 'next/image'
import { countries } from '@g42-workspace/shared'
import type { CountryName } from '@g42-workspace/shared'
import { Typography } from '../Typography/Typography'
import { cn } from '@utils'

export type FlagProps = {
    name: CountryName
    label?: boolean
    showCode?: boolean
    showCountryCode?: boolean
    showCurrency?: boolean
    size?: number
    className?: string
}

const Flag = React.memo(
    React.forwardRef<HTMLImageElement, FlagProps>(function Flag(
        { name, label = false, showCode = false, showCountryCode = false, showCurrency = false, size = 24, className, ...props },
        ref
    ) {
        const selectedCountry = countries.find((c) => c.name === name)
        if (!selectedCountry) return null

        const { name: countryName, code, countryCode, currency, flag } = selectedCountry

        const displayContent = [label && countryName, showCode && code, showCountryCode && countryCode, showCurrency && currency].filter(Boolean).join(' | ')

        return (
            <div className={cn('flex gap-2 items-center', className)}>
                <Image ref={ref} src={flag} alt={`${countryName} flag`} width={size} height={size} {...props} />
                {displayContent && <Typography weight="light">{displayContent}</Typography>}
            </div>
        )
    })
)

export { Flag }
