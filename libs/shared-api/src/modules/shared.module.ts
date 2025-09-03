import { ConfigModule } from '@nestjs/config'
import { HttpModule } from '@nestjs/axios'
import { Module, Provider } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { EntityClassOrSchema } from '@nestjs/typeorm/dist/interfaces/entity-class-or-schema.type'
import { WebsocketService } from './services/websocket.service'
import { HealthResolver } from './resolvers/health-check.resolver'
import { HealthController } from './controllers/health-check.controller'

const RESOLVERS: Provider[] = [HealthResolver]

const SERVICES: Provider[] = [
    WebsocketService
    // RedisService,
]

const ENTITIES: EntityClassOrSchema[] = []

@Module({
    imports: [
        HttpModule,
        TypeOrmModule.forFeature(ENTITIES),
        ConfigModule.forRoot({
            envFilePath: '.env',
            isGlobal: true
        })
    ],
    controllers: [HealthController],
    providers: [...RESOLVERS, ...SERVICES],
    exports: [...RESOLVERS, ...SERVICES]
})
export class SharedModule {}
