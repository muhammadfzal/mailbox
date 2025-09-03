export const playground = true
export const debug = false
export const port = 3333

export const dbConfig = {
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'postgres', 
    database: 'mailbox',
    ssl: {
        rejectUnauthorized: false,
        requestCert: false,
        ca: undefined
    },
    synchronize: true, 
    autoLoadEntities: true
}
