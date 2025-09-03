import { CookieNameEnumerator, IActivityLogs, ISignToken, KeyValuePair } from '@g42-workspace/shared'
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql'
import { Observable } from 'rxjs'
import { catchError, tap } from 'rxjs/operators'

import { TokenService } from '../token.service'

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    public constructor(
        private readonly tokenService: TokenService,
        private eventEmitter: EventEmitter2
    ) {}

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const data: Partial<IActivityLogs> = {}
        const details: Record<string, any> = {},
            reqType = context.getType<GqlContextType | 'graphql'>()

        if (reqType === 'graphql') {
            details.api_path = 'graphql'

            const gqlContext: KeyValuePair = GqlExecutionContext.create(context)

            const cookies = gqlContext.getContext().req.cookies

            const accessToken = cookies[CookieNameEnumerator.ACCESS_TOKEN]

            if (accessToken) {
                try {
                    const { id }: ISignToken = this.tokenService.verifyToken(accessToken)
                    data.user_id = id
                } catch {
                    console.log('Token verification failed for logging interceptor')
                }
            }

            details.api_name = gqlContext.getInfo().fieldName
            data.action = gqlContext.getInfo().fieldName
            if (details.api_name === 'signIn') {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const { password, ...otherProps } = gqlContext.getArgs() // cannot log password for consent and privacy breach purpose

                details.api_body = otherProps
            } else details.api_body = gqlContext.getArgs()
        } else {
            const request = context.switchToHttp().getRequest()

            details.api_path = request.route.path
            details.api_param = request.params
            details.api_body = request.body
        }

        const now = Date.now()
        if (!data.action) {
            data.action = ''
        }

        const requestResponse = next.handle().pipe(
            tap((response) => {
                details.query_time = `${Date.now() - now} ms`
                details.api_response = response
                data.details = details

                this.eventEmitter.emit('API_LOG', data)
            }),
            catchError((error) => {
                details.query_time = `${Date.now() - now} ms`
                details.api_response = error
                data.details = details

                this.eventEmitter.emit('API_LOG', data)

                throw error
            })
        )

        return requestResponse
    }
}
