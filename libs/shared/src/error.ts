import { HttpStatusCodeEnumerator } from './enums'
import { IPlatformCustomError } from './interfaces'
import { GraphQLError, GraphQLErrorExtensions } from 'graphql/error'

export class PlatformCustomError extends GraphQLError {
    public constructor({ code, message, stack }: IPlatformCustomError) {
        const numericCode = typeof code === 'number' ? code : HttpStatusCodeEnumerator.INTERNAL_SERVER_ERROR

        super(message, {
            extensions: {
                code: HttpStatusCodeEnumerator[numericCode] || 'INTERNAL_SERVER_ERROR',
                status: numericCode,
                stacktrace: process.env.NODE_ENV !== 'production' ? stack?.split?.('\n') : undefined
            } satisfies GraphQLErrorExtensions
        })

        this.name = 'PlatformCustomError'
    }
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CustomError(errorType: HttpStatusCodeEnumerator, message?: string, stack?: any): PlatformCustomError {
    return new PlatformCustomError({
        code: errorType,
        message: message ? `${message} ${HttpStatusCodeEnumerator[errorType]}` : HttpStatusCodeEnumerator[errorType],
        stack
    })
}

export function CustomErrorPromise(errorType: HttpStatusCodeEnumerator, message?: string): Promise<PlatformCustomError> {
    return new Promise((_resolve, reject) => {
        reject(
            new PlatformCustomError({
                code: errorType,
                message: message ? message + ' ' + HttpStatusCodeEnumerator[errorType] : HttpStatusCodeEnumerator[errorType]
            })
        )
    })
}

export function CustomCatchErrorFn(errorType: HttpStatusCodeEnumerator, message?: string) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (error: any) => CustomError(errorType, message || error)
}
