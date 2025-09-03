export interface IPlatformCustomError {
    code: number
    message: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    stack?: any
}
