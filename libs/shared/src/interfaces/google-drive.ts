export interface FolderExistenceResponse {
    exists: boolean
    files: Array<{ id: string; name: string }>
}
