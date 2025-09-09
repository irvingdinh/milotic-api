import { createKeyv } from '@keyv/redis';
import { CacheModule, CacheModuleOptions } from '@nestjs/cache-manager';
import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import Keyv from 'keyv';

const redisConnections: Set<Keyv> = new Set();

export const cacheModule = CacheModule.registerAsync({
  isGlobal: true,
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService): CacheModuleOptions => {
    const keyv = createKeyv(config.getOrThrow('REDIS_URL'));
    redisConnections.add(keyv);
    return {
      stores: [keyv],
    };
  },
});

@Injectable()
export class RedisCleanupService implements OnApplicationShutdown {
  async onApplicationShutdown(): Promise<void> {
    const cleanupPromises = Array.from(redisConnections).map((keyv) => {
      void keyv.disconnect();
    });

    await Promise.all(cleanupPromises);
  }
}
