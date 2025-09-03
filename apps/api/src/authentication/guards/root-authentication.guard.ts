import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { GqlExecutionContext } from '@nestjs/graphql'
import { CustomError, HttpStatusCodeEnumerator, ISignToken } from '@g42-workspace/shared'
import { TokenService } from '../token.service'

@Injectable()
export class RootUserGuard implements CanActivate {
    public constructor(private readonly tokenService: TokenService) {}

    public canActivate(context: ExecutionContext): boolean {
        try {
            const ctx: GqlExecutionContext = GqlExecutionContext.create(context),
                authorizationHeader: string = ctx.getContext().req.headers.authorization,
                [, token]: string[] = authorizationHeader.split(' '),
                { email }: ISignToken = this.tokenService.decodeToken(token)

            throw CustomError(HttpStatusCodeEnumerator.FORBIDDEN)
        } catch (e) {
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
        }
    }
}
