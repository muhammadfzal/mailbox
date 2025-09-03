import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { TokenService } from '../token.service'
import { Observable } from 'rxjs'
import { GqlExecutionContext } from '@nestjs/graphql'
import { CookieNameEnumerator, ICurrentUser, KeyValuePair } from '@g42-workspace/shared'

@Injectable()
export class DecodeTokenInterceptor implements NestInterceptor {
    constructor(private readonly tokenService: TokenService) {}

    intercept(executionContext: ExecutionContext, next: CallHandler): Observable<any> {
        const context: KeyValuePair = GqlExecutionContext.create(executionContext).getContext()

        const cookies = context.req.cookies

        const accessToken = cookies?.[CookieNameEnumerator.ACCESS_TOKEN]

        try {
            if (accessToken) {
                const decodedToken = this.tokenService.verifyToken(accessToken)

                if (decodedToken) {
                    this.tokenService.checkExpiry(decodedToken.exp)

                    const { id, email, roles } = decodedToken

                    context.user = {
                        id,
                        email,
                        roles
                    } as ICurrentUser
                }
            }
        } catch (err) {
            console.warn('[DecodeTokenInterceptor] Invalid or expired token (ignored):', err.message)
        }

        return next.handle()
    }
}
