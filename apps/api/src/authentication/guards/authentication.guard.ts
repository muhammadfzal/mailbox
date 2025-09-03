import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { GqlExecutionContext } from '@nestjs/graphql'
import { CookieNameEnumerator, CustomError, ErrorMessagesEnumerator, HttpStatusCodeEnumerator, ICurrentUser, KeyValuePair } from '@g42-workspace/shared'
import { TokenService } from '../token.service'
import { PERMISSIONS_METADATA_KEY } from '../../constants'
import { Reflector } from '@nestjs/core'
import { PermissionService } from '../permission/permission.service'
import { DataSource } from 'typeorm'
import { ProfileEntity } from '@g42-workspace/shared-api'

/**
 * This acts as two in one,it can check auth along with permissions, just follow the pattern below.
 *     @AssignPermissions(PermissionsEnumerator.CREATE_USER)
 *     @UseGuards(AuthenticationGuard)
 * **/

@Injectable()
export class AuthenticationGuard implements CanActivate {
    public constructor(
        private readonly tokenService: TokenService,
        private reflector: Reflector,
        private readonly permissionsService: PermissionService,
        private readonly dataSource: DataSource
    ) {}

    public async canActivate(executionContext: ExecutionContext): Promise<boolean> {
        const context: KeyValuePair = GqlExecutionContext.create(executionContext).getContext()

        const cookies = context.req.cookies

        const accessToken = cookies[CookieNameEnumerator.ACCESS_TOKEN]

        if (!accessToken) {
            throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.TOKEN_NOT_FOUND)
        }

        try {
            const decodedToken = this.tokenService.verifyToken(accessToken)

            if (!decodedToken) throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.INVALID_TOKEN)

            this.tokenService.checkExpiry(decodedToken.exp)

            const { id, email, roles } = decodedToken

            const userExists = await this.dataSource.getRepository(ProfileEntity).exists({ where: { id } })

            if (!userExists) {
                throw CustomError(HttpStatusCodeEnumerator.UNAUTHORIZED, ErrorMessagesEnumerator.USER_NOT_FOUND)
            }

            // Assign values in the context for the rest of the application to use
            context.user = { id, email, roles } as ICurrentUser

            const requiredPermissions: string[] = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_METADATA_KEY, [
                executionContext.getHandler(),
                executionContext.getClass()
            ])

            if (requiredPermissions?.length) {
                if (email) return true

                const hasPermissions = await this.permissionsService.hasPermissions(requiredPermissions, roles)

                if (!hasPermissions) {
                    throw CustomError(HttpStatusCodeEnumerator.FORBIDDEN, ErrorMessagesEnumerator.USER_HAS_NO_PERMISSION)
                }
            }

            return true
        } catch (error) {
            console.error('NextAuth token verification failed:', error)
            throw error
        }
    }
}
