'use client'

import React, { useCallback, useMemo, useState } from 'react'
import type { CountryName } from '@g42-workspace/shared'
import { countries } from '@g42-workspace/shared'
import {
    Button,
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    Flag,
    Popover,
    PopoverContent,
    PopoverTrigger,
    Typography
} from '@components'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { cn } from '@utils'

type CountrySelectorProps = {
    defaultCountry?: CountryName
    onCountrySelect: (country: (typeof countries)[number]) => void
    placeholder?: string
    label?: boolean
    showCode?: boolean
    showCountryCode?: boolean
    showCurrency?: boolean
    className?: string
}

const CountrySelector: React.FC<CountrySelectorProps> = ({
    defaultCountry,
    onCountrySelect,
    label,
    showCode,
    showCountryCode,
    showCurrency,
    placeholder = 'Select Country',
    className
}) => {
    const [searchQuery, setSearchQuery] = useState('')
    const [open, setOpen] = useState(false)
    const [selectedCode, setSelectedCode] = useState(defaultCountry ? countries.find((c) => c.name === defaultCountry)?.code || countries[0].code : '')

    const selectedCountry = useMemo(() => {
        return selectedCode ? countries.find((c) => c.code === selectedCode) || countries[0] : undefined
    }, [selectedCode])

    const getSearchFields = useCallback(
        (country: (typeof countries)[number]) => {
            const fields: string[] = []
            if (label) fields.push(country.name)
            if (showCode) fields.push(country.code)
            if (showCountryCode) fields.push(country.countryCode)
            if (showCurrency) fields.push(country.currencySymbol)
            return fields
        },
        [label, showCode, showCountryCode, showCurrency]
    )

    const filteredCountries = useMemo(() => {
        if (!searchQuery) return countries
        const query = searchQuery.toLowerCase()
        return countries.filter((country) => getSearchFields(country).some((field) => field.toLowerCase().includes(query)))
    }, [searchQuery, getSearchFields])

    const getSearchValue = useCallback((country: (typeof countries)[number]) => getSearchFields(country).join(' '), [getSearchFields])

    const handleChange = (code: string) => {
        const country = countries.find((c) => c.code === code)
        if (country) {
            setSelectedCode(country.code)
            onCountrySelect(country)
            setOpen(false)
        }
    }

    const getPlaceholder = () => {
        const placeholders = []
        if (label) placeholders.push('Country')
        if (showCode) placeholders.push('Code')
        if (showCountryCode) placeholders.push('Country Code')
        if (showCurrency) placeholders.push('Currency')

        return `${placeholders.join(', ')}`
    }

    return (
        <div className={cn('w-full max-w-md gap-2', className)}>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="input" size="input" role="combobox" aria-expanded={open} className="w-full justify-between">
                        {selectedCountry ? (
                            <Flag
                                name={selectedCountry.name as CountryName}
                                label={label}
                                showCode={showCode}
                                showCountryCode={showCountryCode}
                                showCurrency={showCurrency}
                            />
                        ) : (
                            <Typography weight="light" className="text-muted-foreground truncate">
                                {placeholder}
                            </Typography>
                        )}
                        <ChevronDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>

                <PopoverContent align="start" className="w-auto min-w-[var(--radix-popover-trigger-width)] max-w-[var(--radix-popover-trigger-width)] p-0">
                    <Command>
                        <CommandInput value={searchQuery} onValueChange={setSearchQuery} placeholder={getPlaceholder()} className="p-2" />
                        <CommandList>
                            {filteredCountries.length === 0 ? (
                                <CommandEmpty>No results found</CommandEmpty>
                            ) : (
                                <CommandGroup>
                                    {filteredCountries.map((country) => (
                                        <CommandItem key={country.code} value={getSearchValue(country)} onSelect={() => handleChange(country.code)}>
                                            <div className="flex justify-between items-center w-full">
                                                <Flag
                                                    name={country.name}
                                                    label={label}
                                                    showCode={showCode}
                                                    showCountryCode={showCountryCode}
                                                    showCurrency={showCurrency}
                                                />
                                                {country.code === selectedCode && <CheckIcon className="mr-2 h-4 w-4 opacity-100" />}
                                            </div>
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            )}
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    )
}

CountrySelector.displayName = 'CountrySelector'

export { CountrySelector }
