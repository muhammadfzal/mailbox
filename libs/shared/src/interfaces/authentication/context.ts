import { Request, Response } from 'express'
import { ICurrentUser } from '../user/current-user'

export interface IContext {
    res: Response
    req: Request
    user?: ICurrentUser
}
