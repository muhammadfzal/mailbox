import { Module, Provider } from '@nestjs/common'
import { AuthenticationModule } from '../authentication/authentication.module'
import { EntityClassOrSchema } from '@nestjs/typeorm/dist/interfaces/entity-class-or-schema.type'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ConstantsEntity } from '@g42-workspace/shared-api'
import { ConstantsService } from './constants/constants.service'
import { ConstantResolver } from './constants/constants.resolver'

const RESOLVERS: Provider[] = [ConstantResolver]

const SERVICES: Provider[] = [ConstantsService]

const ENTITIES: EntityClassOrSchema[] = [ConstantsEntity]

@Module({
    imports: [AuthenticationModule, TypeOrmModule.forFeature(ENTITIES)],
    providers: [...RESOLVERS, ...SERVICES],
    exports: [...RESOLVERS, ...SERVICES]
})
export class MiscellaneousModule {}
