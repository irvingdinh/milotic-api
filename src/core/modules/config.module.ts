import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';

export const configModule = ConfigModule.forRoot({
  isGlobal: true,
  validationSchema: Joi.object({
    PORT: Joi.number().required(),
  }),
});
