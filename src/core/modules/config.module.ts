import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';

export const configModule = ConfigModule.forRoot({
  isGlobal: true,
  validationSchema: Joi.object({
    PORT: Joi.number().required(),
    DATABASE_URL: Joi.string().required(),
    REDIS_URL: Joi.string().required(),
    FIREBASE_SERVICE_ACCOUNT: Joi.string().required(),
    OPENAI_API_KEY: Joi.string().required(),
  }),
});
