/* eslint-disable @typescript-eslint/no-explicit-any */
import { ExecutionContext, Injectable } from '@nestjs/common'
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql'
import { ThrottlerGuard } from '@nestjs/throttler'

@Injectable()
export class GraphqlThrottlerGuard extends ThrottlerGuard {
    public getRequestResponse(incomingContext: ExecutionContext): { req: any; res: any } {
        const reqType = incomingContext.getType<GqlContextType | 'graphql'>()

        if (reqType === 'graphql') {
            const graphqlContext = GqlExecutionContext.create(incomingContext)

            const context = graphqlContext.getContext()

            return {
                req: context.req,
                res: context.res
            }
        }

        return {
            req: incomingContext.switchToHttp().getRequest(),
            res: incomingContext.switchToHttp().getResponse()
        }
    }
}
