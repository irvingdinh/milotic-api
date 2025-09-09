import { NestApplication, NestFactory } from '@nestjs/core';
import request from 'supertest';
import { App } from 'supertest/types';

import { AppModule } from '../src/app.module';

describe('AppModuleSpec', () => {
  let app: NestApplication;

  beforeAll(async () => {
    app = await NestFactory.create(AppModule);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should success', async () => {
    await request(app.getHttpServer() as App)
      .get('/')
      .expect(404);
  });
});
