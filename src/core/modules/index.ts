import { cacheModule, RedisCleanupService } from './cache.module';
import { configModule } from './config.module';

export const modules = [cacheModule, configModule];
export const moduleServices = [RedisCleanupService];
