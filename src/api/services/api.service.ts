import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { DecodedIdToken } from 'firebase-admin/auth';

import { Attributes } from '../../core/utils/attributes';
import { AuthService } from './auth.service';

@Injectable()
export class ApiService {
  constructor(private readonly authService: AuthService) {}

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

  async ensureAuthorize(req: Request): Promise<DecodedIdToken> {
    const user = await this.authorize(req);
    if (user === null) {
      throw new UnauthorizedException();
    }

    return user;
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
}
