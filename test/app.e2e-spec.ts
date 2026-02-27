import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/v1/products (GET)', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/products')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('/v2/products (GET)', async () => {
    const res = await request(app.getHttpServer())
      .get('/v2/products')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
