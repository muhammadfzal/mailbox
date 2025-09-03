import { KeyValuePair } from '../index'

export interface IActivityLogs {
    id: string
    user_id?: string
    team_id?: string
    action: string
    details: Record<string, any>
    created_at: Date
    comment: string
}
