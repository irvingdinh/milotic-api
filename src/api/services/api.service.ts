import { CACHE_MANAGER } from '@nestjs/cache-manager';
import {
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { Request } from 'express';
import { DecodedIdToken } from 'firebase-admin/auth';

import { Attributes } from '../../core/utils/attributes';
import { AuthService } from './auth.service';

@Injectable()
export class ApiService {
  constructor(
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly authService: AuthService,
  ) {}

  async authorize(req: Request): Promise<DecodedIdToken | null> {
    const idToken = req.header('Authorization') as string;
    if (!idToken) {
      return null;
    }

    const decodedIdToken = await this.authService.verifyIdToken(idToken);
    if (decodedIdToken === null) {
      return null;
    }

    return decodedIdToken;
  }

  async ensureAuthorize(
    req: Request,
    withThrottle: boolean = false,
  ): Promise<DecodedIdToken> {
    const decodedIdToken = await this.authorize(req);
    if (decodedIdToken === null) {
      throw new UnauthorizedException();
    }

    if (withThrottle) {
      if (await this.isThrottled(decodedIdToken.uid)) {
        throw new HttpException(
          'Too many requests',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
    }

    return decodedIdToken;
  }

  catch({
    error,
    attrs = new Attributes('unknown'),
    logger = new Logger('unknown'),
  }: {
    error: Error;
    logger: Logger;
    attrs: Attributes;
  }) {
    if (error instanceof HttpException) {
      const status = error.getStatus();

      if (status >= 400 && status < 500) {
        logger.debug(attrs.toErrorJson(error));
        throw error;
      } else if (status >= 500) {
        logger.error(attrs.toErrorJson(error), 'failed');
        throw error;
      }
    }

    logger.error(attrs.toErrorJson(error), 'failed');
    throw new InternalServerErrorException();
  }

  async setThrottle(id: string, ttl: number = 30 * 1000): Promise<void> {
    await this.cache.set(throttleKey(id), true, ttl);
  }

  async deleteThrottle(id: string): Promise<void> {
    try {
      await this.cache.del(throttleKey(id));
    } catch {
      //
    }
  }

  private async isThrottled(id: string): Promise<boolean> {
    try {
      const value = await this.cache.get(throttleKey(id));
      return value !== undefined;
    } catch {
      return false;
    }
  }
}

const throttleKey = (id: string): string => {
  return `throttle:${id}`;
};
