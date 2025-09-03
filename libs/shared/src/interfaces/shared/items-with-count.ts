// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface IItemsWithCount<T = any> {
    items: T[]
    count: number
    page: number
    pageSize: number
}
