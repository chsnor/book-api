import { VersioningType, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { MenusModule } from './menus.module.js';

describe('Menus (v1)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [MenusModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /v1/menus returns 10 items with meta', async () => {
    const res = await request(app.getHttpServer()).get('/v1/menus').expect(200);
    expect(res.body.data).toHaveLength(10);
    expect(res.body.meta).toEqual({ page: 1, limit: 10, total: 10, totalPages: 1 });
  });

  it('GET /v1/menus filters by shop and maxPrice together', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/menus')
      .query({ shop: 'ครัวป้าแจ๋ว', maxPrice: '50' })
      .expect(200);
    expect(res.body.data.length).toBeGreaterThan(0);
    for (const item of res.body.data) {
      expect(item.shop).toBe('ครัวป้าแจ๋ว');
      expect(item.price).toBeLessThanOrEqual(50);
    }
  });

  it('GET /v1/menus returns 400 when maxPrice is invalid', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/menus')
      .query({ maxPrice: '-5' })
      .expect(400);
    expect(res.body).toHaveProperty('statusCode', 400);
    expect(res.body).toHaveProperty('message');
  });

  it('GET /v1/menus/search searches name and shop case-insensitively', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/menus/search')
      .query({ q: 'ชงดี' })
      .expect(200);
    expect(res.body.data.length).toBe(2);
  });

  it('POST / PATCH / DELETE / 404 flow works with validation', async () => {
    await request(app.getHttpServer())
      .post('/v1/menus')
      .send({ name: 'Bad', shop: 'Shop', category: 'steak', price: 5, spicyLevel: 0 })
      .expect(400);

    const created = await request(app.getHttpServer())
      .post('/v1/menus')
      .send({ name: 'ผัดไทย', shop: 'เจ๊หมวยก๋วยเตี๋ยว', category: 'noodle', price: 60, spicyLevel: 2 })
      .expect(201);
    expect(created.body.id).toBe(11);

    const updated = await request(app.getHttpServer())
      .patch('/v1/menus/11')
      .send({ price: 70 })
      .expect(200);
    expect(updated.body.price).toBe(70);

    await request(app.getHttpServer()).delete('/v1/menus/11').expect(204);
    await request(app.getHttpServer()).get('/v1/menus/11').expect(404);
  });
});
