import { TypeOrmModule } from '@nestjs/typeorm'
import { EntityClassOrSchema } from '@nestjs/typeorm/dist/interfaces/entity-class-or-schema.type'
import { Module, Provider } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { AccessTokenEntity, PermissionEntity, ProfileEntity } from '@g42-workspace/shared-api'
import { COOKIE_EXPIRATION_TIMES, CookieNameEnumerator } from '@g42-workspace/shared'

import { AuthenticationGuard, RootUserGuard } from '@guards'
import { TokenService } from './token.service'
import { PermissionResolver } from './permission/permission.resolver'
import { PermissionService } from './permission/permission.service'
import { UsersRolesPermissionsService } from './user-role-permission/user-role-permission.service'
import { CookieService } from './cookie.service'
import { ConfigModule, ConfigService } from '@nestjs/config'

const SERVICES: Provider[] = [PermissionService, UsersRolesPermissionsService, TokenService, CookieService]

const GUARDS: Provider[] = [AuthenticationGuard, RootUserGuard]

const RESOLVERS: Provider[] = [PermissionResolver]

const ENTITIES: EntityClassOrSchema[] = [AccessTokenEntity, PermissionEntity, ProfileEntity]

@Module({
    imports: [
        JwtModule.registerAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_SECRET'),
                signOptions: {
                    expiresIn: COOKIE_EXPIRATION_TIMES[CookieNameEnumerator.REFRESH_TOKEN]
                }
            }),
            inject: [ConfigService]
        }),
        TypeOrmModule.forFeature(ENTITIES)
    ],
    providers: [...GUARDS, ...RESOLVERS, ...SERVICES],
    exports: [...RESOLVERS, ...SERVICES]
})
export class AuthenticationModule {}
