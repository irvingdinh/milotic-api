import { NestApplication, NestFactory } from '@nestjs/core';
import request from 'supertest';
import { App } from 'supertest/types';

import { AppModule } from '../../../../../src/app.module';
import { env } from '../../../../app';

describe('StoreControllerSpec', () => {
  let app: NestApplication;

  beforeAll(async () => {
    app = await NestFactory.create(AppModule);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it(
    'should success',
    async () => {
      const res = await request(app.getHttpServer() as App)
        .post('/api/v1/applications/ask')
        .set({ Authorization: env.ACCESS_TOKEN })
        .send({
          text: 'The Sun is around the Globe, or the Globe is around the Sun?',
        })
        .expect(201);

      console.log(res.text);
    },
    60 * 1000,
  );
});
