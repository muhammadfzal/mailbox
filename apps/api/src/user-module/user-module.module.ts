import { HttpModule } from '@nestjs/axios'
import { Module, Provider } from '@nestjs/common'
import { UserAuthenticationResolver } from './user/authentication/user-authentication.resolver'
import { UserAuthenticationService } from './user/authentication/user-authentication.service'
import { EntityClassOrSchema } from '@nestjs/typeorm/dist/interfaces/entity-class-or-schema.type'
import { AuthenticationModule } from '../authentication/authentication.module'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AccessTokenService } from './user/access-tokens/access-tokens.service'
import { VersionResolver } from './version/version.resolver'
import { VersionService } from './version/version.service'
import { UserResolver } from './user/user.resolver'
import { UserService } from './user/user.service'
import { ReferralService } from './referral/referral.service'
import { AccessTokenEntity, ReferralEntity, SharedModule, VersionEntity, ProfileEntity } from '@g42-workspace/shared-api'

import { UserFieldsResolver } from './user/user-fields.resolver'

const RESOLVERS: Provider[] = [UserAuthenticationResolver, UserResolver, VersionResolver, UserFieldsResolver]

const SERVICES: Provider[] = [AccessTokenService, ReferralService, UserService, UserAuthenticationService, VersionService, HttpModule]

const ENTITIES: EntityClassOrSchema[] = [ReferralEntity, ProfileEntity, AccessTokenEntity, VersionEntity]

@Module({
    imports: [HttpModule, SharedModule, AuthenticationModule, TypeOrmModule.forFeature(ENTITIES)],
    controllers: [],
    providers: [...RESOLVERS, ...SERVICES],
    exports: [...RESOLVERS, ...SERVICES]
})
export class UserModule {}
