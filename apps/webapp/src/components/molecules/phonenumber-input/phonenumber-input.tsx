'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Input, Typography } from '@components'
import { countries } from '@g42-workspace/shared'
import { CountrySelector } from './../country-selector'

type PhoneNumberInputProps = {
    value?: string
    onChange: (fullPhoneNumberOrEmpty: string) => void
    onBlur?: () => void
    showError?: boolean
    focus?: boolean
    defaultCountryName?: string
    onCountryChange?: (country: (typeof countries)[number]) => void
    selectedCountry?: (typeof countries)[number]
}

const getExpectedDigits = (format: string) => format.split('').filter((char) => char === 'X').length

const formatPhoneNumber = (digits: string, format: string) => {
    let formatted = ''
    let digitIndex = 0
    for (let i = 0; i < format.length; i++) {
        if (format[i] === 'X') {
            if (digits[digitIndex]) {
                formatted += digits[digitIndex]
                digitIndex++
            } else {
                break
            }
        } else {
            if (digitIndex < digits.length) {
                formatted += format[i]
            }
        }
    }
    return formatted
}

const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
    value = '',
    onChange,
    onBlur,
    showError = false,
    focus = false,
    defaultCountryName,
    onCountryChange,
    selectedCountry: selectedCountryProp
}) => {
    const [internalCountry, setInternalCountry] = useState(defaultCountryName ? countries.find((c) => c.name === defaultCountryName) || undefined : undefined)

    const selectedCountry = selectedCountryProp || internalCountry

    const [digits, setDigits] = useState(value)

    const inputRef = useRef<HTMLInputElement>(null)
    useEffect(() => {
        if (focus && inputRef.current) {
            const timeout = setTimeout(() => {
                inputRef.current?.focus()
            }, 100)
            return () => clearTimeout(timeout)
        }
    }, [focus])

    const expectedDigits = useMemo(() => (selectedCountry ? getExpectedDigits(selectedCountry.phoneNumberFormat) : 0), [selectedCountry])

    const formattedPhoneNumber = useMemo(() => (selectedCountry ? formatPhoneNumber(digits, selectedCountry.phoneNumberFormat) : ''), [digits, selectedCountry])

    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const input = e.target.value
            const newDigits = input.replace(/\D/g, '')
            if (newDigits.length > expectedDigits) return
            setDigits(newDigits)
            if (newDigits.length === expectedDigits) {
                onChange(`${selectedCountry?.countryCode ?? ''}-${newDigits}`)
            } else {
                onChange('')
            }
        },
        [expectedDigits, onChange, selectedCountry]
    )

    const handleCountryChange = useCallback(
        (country: (typeof countries)[number]) => {
            if (!selectedCountryProp) setInternalCountry(country)
            setDigits('')
            onChange('')
            if (onCountryChange) onCountryChange(country)
        },
        [onChange, onCountryChange, selectedCountryProp]
    )

    const isSelectedCountryValid = selectedCountry !== undefined

    return (
        <div className="flex gap-2 flex-wrap">
            <CountrySelector
                defaultCountry={isSelectedCountryValid ? selectedCountry.name : undefined}
                onCountrySelect={handleCountryChange}
                showCountryCode
                className="w-[150px]"
                placeholder="Select Code"
            />
            <Input
                className="flex-1"
                id="phone-input"
                ref={inputRef}
                disabled={!isSelectedCountryValid}
                placeholder={isSelectedCountryValid ? selectedCountry.phoneNumberFormat : 'Enter phone number'}
                value={formattedPhoneNumber}
                onChange={handleInputChange}
                onBlur={onBlur}
                maxLength={isSelectedCountryValid ? selectedCountry.phoneNumberFormat.length : 0}
            />
            {showError && (
                <Typography className="text-error text-xs w-full">
                    {isSelectedCountryValid ? `Invalid phone number. Expected ${expectedDigits} digits.` : 'Please enter a valid phone number'}
                </Typography>
            )}
        </div>
    )
}

export { PhoneNumberInput }
