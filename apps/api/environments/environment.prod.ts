import { ProviderTypeEnumerator, UserTypeEnumerator } from '@g42-workspace/shared'

export const rootUserDetails = {
        name: 'root',
        username: 'root',
        user_type: UserTypeEnumerator.ADMIN,
        email: 'root@root.com',
        password: 'G42Root@123##Musavir',
        provider: ProviderTypeEnumerator.MANUAL,
        provider_id: 'M001'
    },
    playground = true,
    debug = false,
    port = 3333,
    aiModelConfiguration = {
        url: '',
        token: '',
        seed: '',
        height: 1024,
        width: 1024,
        steps: 25
    },
    awsDetails = {


    },
    dbConfig = {
        type: 'postgres',
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: 'postgres',
        database: 'mailbox',
        ssl: false,
        synchronize: true,
        autoLoadEntities: true
    }
