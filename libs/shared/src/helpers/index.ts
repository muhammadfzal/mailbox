import { KeyValuePair } from '../interfaces'
import { INotificationData, NotificationTypeEnumerator } from '../enums'

/*
 *	@function getEnumeratorValues
 *	@description Returns the values from the given enumerator.
 *	@param {Record<string, T>} enumerator Enumerator.
 *	@returns {T[]}
 */
export function getEnumeratorValues<T>(enumerator: Record<string, T>): T[] {
    return Object.values(enumerator) as T[]
}

/*
 *	@function getEnumeratorKeys
 *	@description Returns the keys from the given enumerator.
 *	@param {Record<string, T>} enumerator Enumerator.
 *	@returns {T[]}
 */
export function getEnumeratorKeys<T>(enumerator: Record<string, T>): string[] {
    return Object.keys(enumerator)
}

/*
 *	@function nameToInitials
 *	@description Returns the initials of the name.
 *	@param {string} string name.
 *	@returns {string}
 */
export function nameToInitials(fullName: string): string {
    const words: string[] = fullName.trim().split(' ')

    if (!words.length) return ''

    return words.length === 1 ? `${words[0].charAt(0)}` : `${words[0].charAt(0)}${words[words.length - 1].charAt(0)}`
}

/*
 *	@function capitalizeString
 *	@description Returns captalize the firts letter of words in a string.
 *	@param name {string} any string.
 *	@param all {boolean} if to caplize all words, or just the first word.
 *	@returns {string}
 */
export function capitalizeString(name: string, all = true): string {
    return all
        ? name
              .toLowerCase()
              .split(' ')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ')
        : name.charAt(0).toUpperCase() + name.slice(1)
}

/*
 * @function addLeadingZeros Padds the given number with zeros.
 * @description Adds leading zeros to the given string until the result length is of the given result length.
 * @param {number} number Number.
 * @param {number} resultLength Result length.
 * @returns {string}
 */
export function addLeadingZeros(number: number, resultLength: number): string {
    let result = String(number)

    while (result.length < resultLength) result = '0' + result

    return result
}

/*
 *	@function formatDateWRTTime
 *	@description Returns the formatted time wrt to given time.
 *	@param {string} time number.
 *	@param {string} referenceTime number --optional.
 *	@returns {string}
 */
export function formatDateWRTTime(time: number | string, referenceTime?: number | string, returnDetailedTime?: boolean): string {
    if (typeof time === 'string') time = parseFloat(time)

    if (referenceTime && typeof referenceTime === 'string') referenceTime = parseFloat(referenceTime)

    const dateDifferenceInMilliseconds: number = Math.floor((referenceTime ? new Date(referenceTime).getTime() : Date.now()) - new Date(time).getTime())

    if (dateDifferenceInMilliseconds < 1000 * 30)
        // 30 secondds
        return 'just now'

    if (dateDifferenceInMilliseconds < 1000 * 60)
        // 1 minutes
        return 'moments ago'

    return transformToFormattedTime(time, returnDetailedTime)
}

/**
 * convert ekyc non iso dates to iso formated date string with mmddyyyy to ddmmyyyy
 * @param  ekycDate ekycDate date coming like 10/02/2002
 * @returns returns string to 02-10-2002
 */
export function ekycDateToIsoDate(ekycDate: string): string {
    const seperate: string[] = ekycDate.split('/')

    if (seperate.length < 2) return ''

    return `${seperate[1]}-${seperate[0]}-${seperate[2]}`
}

/*
 * @function transformToFormattedMinutes
 * @description Returns time difference in readable format.
 * @param {number} incomingMilliseconds number.
 * @param {boolean} returnedDetailedTime boolean.
 * @returns {string}
 */
export function transformToFormattedMinutes(incomingMilliseconds: number, returnedDetailedTime?: boolean): string {
    let minutes: number = Math.floor(incomingMilliseconds / 1000 / 60),
        hours: number = Math.floor(Math.abs(minutes / 60))

    const days: number = Math.floor(Math.abs(hours / 24))

    if (hours) minutes = minutes % 60

    if (days) hours = hours % 24

    if (!minutes) return '0 mins'

    if (!hours) return `${addLeadingZeros(minutes, 2)} ${minutes === 1 ? 'min' : 'mins'}`

    if (!minutes) return `${addLeadingZeros(hours, 2)} ${hours === 1 ? 'hr' : 'hrs'}`

    if (!days)
        return returnedDetailedTime
            ? `${addLeadingZeros(hours, 2)} ${hours === 1 ? 'hr' : 'hrs'} and ${addLeadingZeros(minutes, 2)} ${minutes === 1 ? 'min' : 'mins'}`
            : `${addLeadingZeros(hours, 2)} ${hours === 1 ? 'hr' : 'hrs'}`

    return returnedDetailedTime
        ? `${addLeadingZeros(days, 2)} ${days === 1 ? 'day' : 'days'} and ${addLeadingZeros(hours, 2)} ${hours === 1 ? 'hr' : 'hrs'} and ${addLeadingZeros(minutes, 2)} ${minutes === 1 ? 'min' : 'mins'}`
        : `${addLeadingZeros(days, 2)} ${days === 1 ? 'day' : 'days'}`
}

/**
 @function transformToFormattedTime
 @description Returns formattedTime.
 @param {number} dateInMilliseconds number.
 @param {boolean} returnedDetailedTime returns detailed time in DD/MM/YYYY HH:MM:AM/PM else returns DD/MM.YYYY.
 @param {boolean} returnedDetailedTime boolean.
 @returns {string}
 */
export function transformToFormattedTime(dateInMilliseconds: number = Date.now(), returnedDetailedTime = true, delimiter = '/'): string {
    const now = new Date(),
        date = new Date(dateInMilliseconds),
        year = date.getFullYear().toString().slice(2)

    let hours = date.getHours()

    let ampm = 'am'

    if (hours > 11) {
        if (hours > 12) hours = hours % 12

        ampm = 'pm'
    }

    if (returnedDetailedTime && (now.getDate() !== date.getDate() || now.getMonth() !== date.getMonth()))
        return `${addLeadingZeros(date.getDate(), 2)}${delimiter}${addLeadingZeros(date.getMonth() + 1, 2)}${delimiter}${year} ${addLeadingZeros(hours, 2)}:${addLeadingZeros(date.getMinutes(), 2)} ${ampm}`

    if (now.getDate() !== date.getDate() || now.getMonth() !== date.getMonth())
        return `${addLeadingZeros(date.getDate(), 2)}${delimiter}${addLeadingZeros(date.getMonth() + 1, 2)}${delimiter}${year}`

    return `${addLeadingZeros(hours, 2)}:${addLeadingZeros(date.getMinutes(), 2)} ${ampm}`
}

/**
 * checks whether the email address format is valid or not
 * @param {string} email email address to validate
 * @returns boolean for whether the email address is valid or not
 */
export function validateEmail(email: string): boolean {
    // eslint-disable-next-line no-useless-escape
    const regularExpression =
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    return regularExpression.test(email.toLowerCase())
}

/**
 * checks whether the tpin is valid or not
 * @param {string} tpin input tpin
 * @returns boolean for whether the tpin is valid or not
 */
export function validatePin(tpin: string): boolean {
    const regularExpression = /^[0-9]{4}$/

    return regularExpression.test(tpin)
}

/**
 * converts all property values to lowercase
 * @param {KeyValuePair} object object properties to be lowercased
 * @returns lowercased object
 */
export function convertAllPropertiesToLowercase(object: KeyValuePair): KeyValuePair {
    const newObject: Record<string, string> = Object.assign(object)

    for (const key in object) if (typeof object[key] === 'string') newObject[key] = object[key].toLocaleLowerCase()

    return newObject
}

/**
 * recursively remove all the tabs/next lines more than one space from strings and also trims the edges
 * @param {KeyValuePair} object  object for whom all the properties have to be cleaned
 * @returns trimmed values object
 */
export function removeWhiteSpaceFromAllProperties(object: KeyValuePair): KeyValuePair {
    const newObject: KeyValuePair = Object.assign(object)

    for (const key in object)
        if (typeof object[key] === 'string')
            newObject[key] = object[key]
                .replace(/[\n\r\u2028]/g, ' ')
                .replace(/\s\s+/g, ' ')
                .trim()
        else newObject[key] = removeWhiteSpaceFromAllProperties(newObject[key])

    return newObject
}

/**
 * Converts a given date into formatted time WRT given delimiter. Default is `/`
 * @param date Date to convert
 * @returns formatted string
 */
// eslint-disable-next-line @typescript-eslint/no-inferrable-types
export function convertTimeToDDMMYYYYHHMM(date: number | Date | undefined, delimiter: string = '/'): string {
    return !date ? '' : transformToFormattedTime(typeof date === 'number' ? date : date.getTime(), true, delimiter)
}

/**
 * Converts a given date into local time string. Default is `/`
 * @param date Date to convert
 * @param withTime If time is to be displayed
 * @param withWeekDay If week day is to be displayed
 * @returns local time string
 */
export function convertTimeToLocalString(date: number | Date | undefined, withTime = true, withWeekDay = false): string {
    return new Date(date || Date.now()).toLocaleString('en-US', {
        weekday: withWeekDay ? 'short' : undefined,
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: withTime ? '2-digit' : undefined,
        minute: withTime ? '2-digit' : undefined,
        hour12: true
    })
}

export function convertTimeToLocalStringPak(date: number | Date | undefined, withTime = true, withWeekDay = false): string {
    return new Date(date || Date.now()).toLocaleString('en-US', {
        weekday: withWeekDay ? 'short' : undefined,
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: withTime ? '2-digit' : undefined,
        minute: withTime ? '2-digit' : undefined,
        hour12: true,
        timeZone: 'Asia/Karachi'
    })
}

/**
 * Converts a given array of elements to array of unique elements based on the key provided.
 * If key is not given, then the function converts the items to strings and then removes the duplicates
 * @param array input array of elements having duplicates
 * @returns array of unique elements
 */
export function getUniqueObjects<T>(array: T[], key?: string): T[] {
    if (key) {
        const hashmap: Record<string, T> = {}

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        for (const item of array) hashmap[(item as any)[key]] = item

        return Object.values(hashmap)
    }

    const arrayOfStrings: string[] = Array.from(new Set<string>(array.map((item) => JSON.stringify(item))))

    return arrayOfStrings.map((item) => JSON.parse(item))
}

/**
 * recursively flattens a nested JSON object into dot notation, transforming all nested keys into a single, dot-separated key.
 * @param obj  JSON object that you want to flatten into dot notation.
 * @param prefix You generally don't need to provide a value for this parameter. This is used to specify the prefix for the flattened key.
 * It is used internally by the function to keep track of the current key path as it traverses the nested JSON object.
 * @returns flatten object in dot notation
 */
export function flattenObjectToDotNotation(obj: KeyValuePair, prefix = ''): KeyValuePair {
    return Object.keys(obj).reduce((acc: KeyValuePair, key: string) => {
        const pre = prefix.length ? `${prefix}.` : ''

        if (typeof obj[key] === 'object' && obj[key] !== null) Object.assign(acc, flattenObjectToDotNotation(obj[key], pre + key))
        else acc[pre + key] = obj[key]

        return acc
    }, {})
}

/**
 * gives a random number within given boundary
 * @param min minimum number
 * @param max max munber
 * @returns random number
 */
export function getRandomNumberBetweenBoundaries(min: number, max: number): number {
    return parseFloat((Math.random() * (max - min) + min).toFixed(0))
}

/**
 * formats weird EKYC date (DD.MM.YYYY) to ISO 8601 Format (YYYY-MM-DD)
 * @param date
 * @returns formatted date
 */
export function formatDateToYYYYMMDD(date: string): string {
    if (!date || date === '') return ''

    let separator = ''

    if (date.includes('.')) separator = '.'
    else if (date.includes('/')) separator = '/'
    else if (date.includes('-')) separator = '-'

    const [day, month, year] = date.split(separator)

    return year + '-' + month + '-' + day // ISO 8601 format
}

/**
 * checks if string is defined  and is not === ''
 * @param  value
 * @returns boolean if true
 */
export function isDefinedAndEmpty(value: string): boolean {
    return !value && value === ''
}

/**
 * lowercases all the properties of an object which are strings
 * @param object retuen object
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function objectPropertiesToLowercase(object: Record<string, any>): Record<string, any> {
    for (const key in object)
        if (typeof object[key] === 'string') object[key] = (object[key] as string).toLocaleLowerCase()
        else object[key] = objectPropertiesToLowercase(object[key])

    return object
}

/**
 * This just gets the current env for BE only
 * **/

export function getBackendEnv() {
    return process.env.NODE_ENV?.toLowerCase() || 'development'
}

/**
 * This will generate a random number between the ranges
 * **/
export function getRandomInt(min = 1, max = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Transforms generic data to template-specific format
 */
export function notificationTransformData(type: NotificationTypeEnumerator, data: INotificationData) {
    switch (type) {
        case NotificationTypeEnumerator.SIGNUP_CONFIRMATION:
            return {
                name: data.name,
                link: data.link, // Main CTA link to helmetverse.ai
                secondaryLink: data.secondaryLink // Voting page link
            }

        case NotificationTypeEnumerator.ENTRY_SUBMISSION:
            return {
                name: data.name // Only requires the participant's name
            }

        case NotificationTypeEnumerator.SUBMISSION_APPROVED:
            return {
                name: data.name, // Designer name
                link: data.link, // Entry details page
                secondaryLink: data.secondaryLink // Voting page
            }

        case NotificationTypeEnumerator.SUBMISSION_REJECTED:
            return {
                name: data.name, // Participant's name
                reason: data.reason // Rejection reason
            }

        // case NotificationTypeEnumerator.VOTE_REMINDER:
        //     return {
        //         voterName: data.name,
        //         votingDeadline: data.date,
        //         voteLink: data.link,
        //     };

        case NotificationTypeEnumerator.INCOMPLETE_SUBMISSION:
            return {
                name: data.name, // Participant name
                link: data.link // AI creator tool link
            }

        // case NotificationTypeEnumerator.VOTING_SUMMARY:
        //     return {
        //         recipientName: data.name,
        //         totalVotes: data.count,
        //         topDesigns: data.items?.map(item => ({
        //             designTitle: item.title,
        //             designerName: item.name,
        //             voteCount: item.count
        //         })),
        //         announcementDate: data.date,
        //     };

        // case NotificationTypeEnumerator.COMPETITION_RESULTS:
        //     return {
        //         winner: {
        //             designTitle: data.winner?.title,
        //             designerName: data.winner?.name,
        //             description: data.winner?.description
        //         },
        //         finalists: data.finalists?.map(finalist => ({
        //             designTitle: finalist.title,
        //             designerName: finalist.name
        //         })),
        //         galleryLink: data.link
        //     };

        case NotificationTypeEnumerator.WINNER_ANNOUNCEMENT:
            return {
                winnerName: data.name,
                designTitle: data.title,
                awardCategory: data.category,
                ceremonyDate: data.date,
                pressKitLink: data.link
            }

        case NotificationTypeEnumerator.APPRECIATION_EMAIL:
            return {
                name: data.name // Only requires participant name
            }

        default:
            return data
    }
}

export function arrayShuffle<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[array[i], array[j]] = [array[j], array[i]]
    }

    return array
}

export function isSecureEnvironment(): boolean {
    const isLocalhost = process.env.NEXT_PUBLIC_BACKEND_API_URL?.includes('localhost') || process.env.NEXT_PUBLIC_BACKEND_API_URL?.includes('127.0.0.1')

    return !isLocalhost
}

export function getDomainForCookie(origin?: string): string | undefined {
    const nodeEnv = process.env['NODE_ENV'] || 'development'

    if (nodeEnv === 'development') {
        if (origin && origin.includes('localhost')) {
            return undefined
        }
        return '.helmetverse.ai'
    }

    switch (nodeEnv) {
        case 'production':
            return '.helmetverse.ai'
        case 'test':
            return '.helmetverse.ai'
        default:
            return '.helmetverse.ai'
    }
}
