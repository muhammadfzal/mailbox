import { IRole } from './role'

export interface IPermission {
    id?: string
    name: string
    created_at?: number
    updated_at?: number
    roles?: IRole[]
}
