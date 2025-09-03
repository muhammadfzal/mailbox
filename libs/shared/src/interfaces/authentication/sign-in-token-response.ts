import { IUserProfile } from '../profile/profile'

export interface ISignTokenResponse {
    access_token: string
    refresh_token: string
    user?: IUserProfile
}
