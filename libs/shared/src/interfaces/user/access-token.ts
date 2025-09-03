import { ProviderTypeEnumerator } from '../../enums'
import { IUserProfile } from '../profile/profile'

export interface IAccessToken {
    id?: string
    refresh_token: string
    user?: IUserProfile
    userId?: string
    expiry_datetime: number
    created_at?: number
    updated_at?: number
    provider?: ProviderTypeEnumerator
}
