// import { Injectable, OnModuleDestroy } from '@nestjs/common';
// import Redis, { ChainableCommander } from 'ioredis';
// import { ConfigService } from '@nestjs/config';
// import { IoAdapter } from '@nestjs/platform-socket.io';
// import { ServerOptions } from 'socket.io';
// import { createAdapter } from '@socket.io/redis-adapter';
// import { getBackendEnv, RedisTimeoutEnumerator } from '@g42-workspace/shared';
// import { REDIS_SHUFFLES } from '../../../environments/environment';
// import { luaScriptForLocking } from '../../constants';
//
// @Injectable()
// export class RedisService extends IoAdapter implements OnModuleDestroy {
//     public client: Redis;
//     private pubClient: Redis;
//     private subClient: Redis;
//
//     constructor(
//         private readonly configService: ConfigService
//     ) {
//         super();
//     }
//
//     public async connectToRedis() {
//         this.client = new Redis({
//             host: this.configService.get<string>('REDIS_HOST'),
//             port: parseInt(this.configService.get<string>('REDIS_PORT') || '0'),
//             password: this.configService.get<string>('REDIS_PASSWORD'),
//             connectTimeout: 10000,
//             maxRetriesPerRequest: 5,
//             enableOfflineQueue: true,
//             retryStrategy: (times) => {
//                 const delay = Math.min(times * 50, 2000); // exponential backoff
//                 console.warn(`Redis reconnect attempt #${ times }, retrying in ${ delay }ms`);
//                 return delay;
//             },
//             reconnectOnError: (err) => {
//                 const targetErrors = ['READONLY', 'ECONNRESET', 'ETIMEDOUT'];
//                 const isRecoverable = targetErrors.some(e => err.message.includes(e));
//                 if (isRecoverable) {
//                     console.warn('Reconnect on recoverable error:', err.message);
//                     return true;
//                 }
//                 return false;
//             }
//         });
//         this.pubClient = this.client.duplicate();
//         this.subClient = this.client.duplicate();
//
//         this.client.on('connect', () => console.log('Redis connected'));
//         this.pubClient.on('connect', () => console.log('Connected to Redis (Pub Client)'));
//         this.subClient.on('connect', () => {
//             console.log('Connected to Redis (Sub Client)');
//             this.initializeSubscriptions();
//         });
//
//         this.client.on('error', (err) => console.error('Redis (Main) error:', err));
//         this.pubClient.on('error', (err) => console.error('Redis (Pub) error:', err));
//         this.subClient.on('error', (err) => console.error('Redis (Sub) error:', err));
//     }
//
//     createIOServer(port: number, options?: ServerOptions) {
//         const server = super.createIOServer(port, options);
//         server.adapter(createAdapter(this.pubClient, this.subClient));
//         console.log('✅ Redis adapter attached to Socket.IO');
//         return server;
//     }
//
//     async onModuleDestroy() {
//         try {
//             if (this.client?.status === 'ready') {
//                 await this.client.quit();
//             }
//         } catch (error) {
//             console.warn('Error closing main Redis client:', error.message);
//         }
//
//         try {
//             if (this.pubClient?.status === 'ready') {
//                 await this.pubClient.quit();
//             }
//         } catch (error) {
//             console.warn('Error closing Redis pub client:', error.message);
//         }
//
//         try {
//             if (this.subClient?.status === 'ready') {
//                 await this.subClient.quit();
//             }
//         } catch (error) {
//             console.warn('Error closing Redis sub client:', error.message);
//         }
//     }
//
//     public getClient(): Redis {
//         return this.client;
//     }
//
//     /**
//      * Create or initialize a sorted set with optional initial values and TTL
//      * Scores generated via counter key to maintain insertion order
//      * This increments the atomic score counter based on the length of the input
//      * This makes sure that the items are in exact order they are inserted on
//      */
//     public async createZSet(setKey: string, initialValues: string[] = [], ttlSeconds?: number): Promise<void> {
//         const newKey: string = this.getPreFixKey(setKey);
//         const counterKey = `${ newKey }:scoreCounter`;
//
//         let pipeline: ChainableCommander = this.client.pipeline();
//
//         if (initialValues.length > 0) {
//             for (const _value of initialValues) {
//                 pipeline.incr(counterKey);
//             }
//             const counterResults = await pipeline.exec();
//
//             const scores = counterResults
//                 .filter(([err]) => !err)
//                 .map(([, res]) => Number(res));
//
//             pipeline = this.client.pipeline();
//
//             for (let i = 0; i < initialValues.length; i++) {
//                 pipeline.zadd(newKey, scores[i].toString(), initialValues[i]);
//             }
//         }
//
//         if (ttlSeconds) {
//             pipeline.expire(newKey, ttlSeconds);
//         }
//
//         await pipeline.exec();
//     }
//
//     /**
//      * Append unique values to sorted set with counter scores, reset TTL
//      */
//     public async appendToZSet(setKey: string, values: string[], ttlSeconds?: number): Promise<void> {
//         if (values.length === 0) return;
//
//         const newKey: string = this.getPreFixKey(setKey);
//         const counterKey = `${ newKey }:scoreCounter`;
//
//         let pipeline: ChainableCommander = this.client.pipeline();
//
//         // For each value, increment counter and add with NX (only if not exist)
//         for (const _value of values) {
//             pipeline.incr(counterKey);
//         }
//         const counterResults = await pipeline.exec();
//
//         const scores = counterResults
//             .filter(([err]) => !err)
//             .map(([, res]) => Number(res));
//
//         pipeline = this.client.pipeline();
//
//         for (let i = 0; i < values.length; i++) {
//             pipeline.zadd(newKey, 'NX', scores[i].toString(), values[i]);
//         }
//
//         if (ttlSeconds) {
//             pipeline.expire(newKey, ttlSeconds);
//         }
//
//         await pipeline.exec();
//     }
//
//
//     /**
//      * Append unique values to sorted sets with counter scores, reset TTL
//      */
//     public async appendToManyZSet(setKeys: string[], values: string[], ttlSeconds?: number): Promise<void> {
//         if (values.length === 0 || setKeys.length === 0) return;
//
//         const allCounterKeys: string[] = [];
//         const counterMap: Map<string, string[]> = new Map();
//
//         for (const setKey of setKeys) {
//             const newKey = this.getPreFixKey(setKey);
//             const counterKey = `${ newKey }:scoreCounter`;
//             allCounterKeys.push(...values.map(() => counterKey));
//
//             counterMap.set(setKey, values.map(v => v));
//         }
//
//         const incrPipeline = this.client.pipeline();
//         for (const counterKey of allCounterKeys) {
//             incrPipeline.incr(counterKey);
//         }
//         const incrResults = await incrPipeline.exec();
//
//         if (!incrResults) return;
//         const zAddPipeline = this.client.pipeline();
//         let index = 0;
//
//         for (const setKey of setKeys) {
//             const newKey = this.getPreFixKey(setKey);
//             const counterKey = `${ newKey }:scoreCounter`;
//
//             for (const value of values) {
//                 const score = incrResults[index]?.[1];
//                 if (typeof score === 'number') {
//                     zAddPipeline.zadd(newKey, 'NX', score.toString(), value);
//                 }
//                 index++;
//             }
//
//             if (ttlSeconds) {
//                 zAddPipeline.expire(newKey, ttlSeconds);
//                 zAddPipeline.expire(counterKey, ttlSeconds);
//             }
//         }
//
//         await zAddPipeline.exec();
//     }
//
//
//     /**
//      * Remove values from the sorted sets (TTL remains unchanged)
//      */
//     public async removeFromManyZSets(setKeys: string[], values: string[]): Promise<void> {
//         if (values.length === 0 || setKeys.length === 0) return;
//
//         const pipeline = this.client.pipeline();
//
//         for (const setKey of setKeys) {
//             const newKey: string = this.getPreFixKey(setKey);
//             pipeline.zrem(newKey, ...values);
//         }
//
//         await pipeline.exec();
//     }
//
//     /**
//      * Get all members of the sorted set in insertion order (ascending score)
//      */
//     public async getZSetMembers(setKey: string, start = 0, end = -1): Promise<string[]> {
//         const newKey: string = this.getPreFixKey(setKey);
//         const endExcluding = end === -1 ? end : end - 1;
//         return this.client.zrange(newKey, start, endExcluding);
//     }
//
//     /**
//      * Get the count of members in the sorted set
//      */
//     public async getZSetCount(setKey: string): Promise<number> {
//         const newKey: string = this.getPreFixKey(setKey);
//         return this.client.zcard(newKey);
//     }
//
//     /**
//      * Atomically replace the whole sorted set by building a temp sorted set with counter scores
//      */
//     public async replaceZSetAtomic(setKey: string, newValues: string[], ttlSeconds?: number): Promise<void> {
//         const newKey: string = this.getPreFixKey(setKey);
//         const tempKey = `${ newKey }:temp`;
//         const counterKey = `${ newKey }:scoreCounter`;
//
//         let pipeline = this.client.pipeline();
//
//         pipeline.del(tempKey);
//
//         if (newValues.length > 0) {
//             // Increment counter for each value
//             for (const _ of newValues) {
//                 pipeline.incr(counterKey);
//             }
//             const counterResults = await pipeline.exec();
//
//             const incrResults = counterResults.slice(1);
//
//             const scores = incrResults
//                 .filter(([err]) => !err)
//                 .map(([, res]) => Number(res));
//
//             pipeline = this.client.pipeline();
//
//             for (let i = 0; i < newValues.length; i++) {
//                 pipeline.zadd(tempKey, scores[i].toString(), newValues[i]);
//             }
//         }
//
//         if (ttlSeconds) {
//             pipeline.expire(tempKey, ttlSeconds);
//         }
//
//         await pipeline.exec();
//
//         await this.client.rename(tempKey, newKey);
//     }
//
//     /**
//      * This is to set value
//      * **/
//     public async setValue(key: string, value: string, ttlSeconds?: number): Promise<'OK'> {
//         const newKey = this.getPreFixKey(key);
//         if (ttlSeconds) {
//             // Set key with expiry in seconds
//             return this.client.set(newKey, value, 'EX', ttlSeconds);
//         } else {
//             // Set key without expiry
//             return this.client.set(newKey, value);
//         }
//     }
//
//     /**
//      * This is to set value
//      * **/
//     public async getValue(key: string) {
//         const newKey = this.getPreFixKey(key);
//         return this.client.get(newKey);
//     }
//
//     /**
//      * Use this to setup locks and check if lock exists
//      * **/
//     public async lockStatus(lockKey: string): Promise<boolean> {
//         try {
//             const newKey = this.getPreFixKey(lockKey);
//             const ttl = `${ RedisTimeoutEnumerator.PROCESSING_TIME }`;
//             const result = await this.client.eval(luaScriptForLocking, 1, newKey, ttl);
//             return result === 1;
//         } catch (error) {
//             console.error('Redis locking error:', error);
//             throw error;
//         }
//     }
//
//     public async copyAInToBRedis(keyA: string, keyB: string, rounds = REDIS_SHUFFLES): Promise<boolean> {
//         const newKeyA = this.getPreFixKey(keyA);
//         const newKeyB = this.getPreFixKey(keyB);
//         const pipeline = this.client.pipeline();
//
//         for (let i = 0; i < rounds; i++) {
//             pipeline.copy(`${ newKeyA }:${ i }`, `${ newKeyB }:${ i }`, 'REPLACE');
//         }
//         await pipeline.exec();
//
//         return true;
//     }
//
//     public async keyExists(key: string): Promise<boolean> {
//         const newKey: string = this.getPreFixKey(key);
//         return !!await this.client.exists(newKey);
//     }
//
//     public async deleteKeys(keys: string[]): Promise<boolean> {
//         const pipeline: ChainableCommander = this.client.pipeline();
//
//         for (const key of keys) {
//             const newKey: string = this.getPreFixKey(key);
//             pipeline.del(newKey);
//         }
//
//         await pipeline.exec();
//
//         return true;
//     }
//
//     public getPreFixKey(key: string): string {
//         const environment = getBackendEnv();
//         return environment + ':' + key;
//     }
//
//     public async waitUntilReady(maxAttempts = 10, intervalMs = 1000): Promise<void> {
//         for (let attempt = 1; attempt <= maxAttempts; attempt++) {
//             try {
//                 const pong = await this.client.ping();
//                 if (pong === 'PONG') {
//                     console.log('✅ Redis is ready');
//                     return;
//                 }
//             } catch (err) {
//                 console.warn(`⏳ Redis not ready yet (attempt ${ attempt })`);
//             }
//
//             await new Promise(res => setTimeout(res, intervalMs));
//         }
//
//         throw new Error('❌ Redis did not become ready after multiple attempts');
//     }
//
//     private initializeSubscriptions() {
//         this.subClient.subscribe('__keyevent@0__:expired', (err, count) => {
//             if (err) {
//                 console.error('Failed to subscribe to Redis channels:', err);
//                 return;
//             }
//             console.log(`Subscribed to ${ count } channel(s).`);
//         });
//
//         this.subClient.on('message', async (channel, message) => {
//             console.log(`Received message on channel ${ channel }: ${ message }`);
//
//             if (channel === '__keyevent@0__:expired') {
//                 console.log(`Key expired: ${ message }`);
//             }
//         });
//     }
// }
