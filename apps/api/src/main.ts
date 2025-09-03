import { INestApplication, Logger } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { GLOBAL_API_PREFIX } from '@g42-workspace/shared'
import { port } from '../environments/environment'
import { ApplicationModule } from './application.module'
import * as cookieParser from 'cookie-parser'
import { getAllowedOrigins } from '@g42-workspace/shared-api'

async function bootstrap(): Promise<void> {
    const application: INestApplication = await NestFactory.create(ApplicationModule)

    const expressApp = application.getHttpAdapter().getInstance()
    expressApp.set('trust proxy', true)

    const allowedOrigins = getAllowedOrigins(process.env.NODE_ENV)

    application.enableCors({
        origin: allowedOrigins,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true
    })

    application.use(cookieParser())

    // const redisService = application.get(RedisService);
    // await redisService.connectToRedis();

    // application.useWebSocketAdapter(redisService);

    await application.listen(port, () => {
        Logger.log('Listening at http://localhost:' + port + '/' + GLOBAL_API_PREFIX)
        Logger.log('Listening at http://localhost:' + port + '/' + 'healthz')
    })
}

bootstrap()
