export * from './cookie.helper'

export * from './getTokenForProvider.helper'

export * from './randomSeed'

export const errorParser = (message: string) => {
    if (!message) return 'Failed to perform action.'

    if (message !== 'Failed to fetch') {
        const splits = message?.split(' ')
        splits.pop()
        return splits.join(' ')
    }
    return message
}
