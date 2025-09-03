import { createParamDecorator, ExecutionContext } from '@nestjs/common'
import { GqlExecutionContext } from '@nestjs/graphql'
import { CustomError, HttpStatusCodeEnumerator, ICurrentUser } from '@g42-workspace/shared'

export const CurrentUser = createParamDecorator((_: unknown, context: ExecutionContext): ICurrentUser => {
    if (GqlExecutionContext.create(context).getContext()?.req?.headers?.decodedToken as ICurrentUser)
        return GqlExecutionContext.create(context).getContext()?.req?.headers?.decodedToken

    throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED)
})
