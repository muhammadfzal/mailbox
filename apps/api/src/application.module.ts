import { Module } from '@nestjs/common'
import { GraphQLModule } from '@nestjs/graphql'
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm'
import { getMetadataArgsStorage } from 'typeorm'
import { TableMetadataArgs } from 'typeorm/metadata-args/TableMetadataArgs'
import { ApolloDriver } from '@nestjs/apollo'
import { ThrottlerModule } from '@nestjs/throttler'
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core'
import { EventEmitterModule } from '@nestjs/event-emitter'

import { debug, playground } from '../environments/environment'
import { AuthenticationModule } from './authentication/authentication.module'
import { UserModule } from './user-module/user-module.module'
import { GraphqlThrottlerGuard } from '@guards'
import { LoggingInterceptor } from './authentication/interceptors/logging.interceptor'
import { ConfigModule, ConfigService } from '@nestjs/config'

const MODULES = [
    ConfigModule.forRoot({
        isGlobal: true,
        envFilePath: '.env',
        load: [
            () => ({
                DB_TYPE: 'postgres',
                DB_HOST: 'localhost',
                DB_PORT: 5432,
                DB_USERNAME: 'postgres',
                DB_PASSWORD: 'postgres',
                DB_NAME: 'mailbox',
                DB_SYNCHRONIZE: true,
                DB_SSL: false
            })
        ]
    }),

    TypeOrmModule.forRootAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: async (configService: ConfigService) =>
            ({
                type: 'postgres',
                host: configService.get<string>('DB_HOST') || 'localhost',
                port: configService.get<number>('DB_PORT') || 5432,
                username: configService.get<string>('DB_USERNAME') || 'postgres',
                password: configService.get<string>('DB_PASSWORD') || 'postgres',
                database: configService.get<string>('DB_NAME') || 'mailbox',
                synchronize: configService.get<boolean>('DB_SYNCHRONIZE') !== false,
                entities: getMetadataArgsStorage().tables.map(({ target }: TableMetadataArgs) => target),
                ssl: configService.get<boolean>('DB_SSL')
                    ? {
                          rejectUnauthorized: false,
                          requestCert: false,
                          ca: undefined
                      }
                    : false,
                extra: {
                    ssl: configService.get<boolean>('DB_SSL')
                        ? {
                              rejectUnauthorized: false
                          }
                        : false
                }
            }) as TypeOrmModuleOptions
    }),

    GraphQLModule.forRoot({
        driver: ApolloDriver,
        autoSchemaFile: true,
        playground,
        debug,
        uploads: {
            maxFileSize: 80000000,
            maxFiles: 5
        },
        installSubscriptionHandlers: true,
        context: ({ req, res }) => ({ req, res })
    }),
    ThrottlerModule.forRoot({
        throttlers: [
            {
                ttl: 30000,
                limit: 20
            }
        ]
    }),
    EventEmitterModule.forRoot(),
    AuthenticationModule,
    UserModule
]

@Module({
    imports: MODULES,
    providers: [
        {
            provide: APP_GUARD,
            useClass: GraphqlThrottlerGuard
        },
        {
            provide: APP_INTERCEPTOR,
            useClass: LoggingInterceptor
        }
    ]
})
export class ApplicationModule {}
