import { Inject, Injectable } from '@nestjs/common';
import * as Redis from 'ioredis';

@Injectable()
export class RedisService {
    constructor(@Inject('REDIS_CLIENT') private redisClient: Redis.Redis) {
        console.log("Redis Connected Sucessfully")
    }
    async setValue<T>(
        key: string,
        value: T,
        ttlInSeconds?: number,
    ): Promise<boolean> {
        const valueStr = JSON.stringify(value);

        if (ttlInSeconds !== undefined && ttlInSeconds > 0)
            await this.redisClient.set(key, valueStr, 'EX', ttlInSeconds);
        else await this.redisClient.set(key, valueStr);
        return true;
    }
    async getValue<T>(key: string): Promise<T | null> {
        const result = await this.redisClient.get(key);
        return result ? JSON.parse(result) : null;
    }
}
