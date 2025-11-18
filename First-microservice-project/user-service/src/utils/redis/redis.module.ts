import { Module } from '@nestjs/common';
import { RedisService } from './service/redis.service';
import * as Redis from 'ioredis';

@Module({
    imports: [],
    providers: [
        {
            provide: 'REDIS_CLIENT',
            useFactory: () => {
                const redis=  new Redis.Redis({
                    host: 'localhost',
                    port: 6379,
                });
                console.log("Redis is ready to use..");
                return redis;
            },
        },
        RedisService,
    ],
    exports: [RedisService],
})
export class RedisModule {}
