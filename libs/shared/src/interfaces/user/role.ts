import { IUserProfile } from '../profile/profile'
import { IPermission } from './permission'

export interface IRole {
    id?: string
    name: string
    users?: IUserProfile[]
    permissions?: IPermission[]
    created_at?: number
    updated_at?: number
}
