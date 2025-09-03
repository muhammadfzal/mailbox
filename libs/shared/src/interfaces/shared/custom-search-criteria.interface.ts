export interface CustomSearchCriteriaInterface {
    filters: { [x: string]: { isLike: boolean; value: string | string[] | boolean } }
    base: string[]
}
