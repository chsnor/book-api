import { VersioningType, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { BookingsModule } from './bookings.module.js';

describe('Bookings (v1)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [BookingsModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /v1/bookings returns 10 items with meta', async () => {
    const res = await request(app.getHttpServer()).get('/v1/bookings').expect(200);
    expect(res.body.data).toHaveLength(10);
    expect(res.body.meta).toEqual({ page: 1, limit: 10, total: 10, totalPages: 1 });
  });

  it('GET /v1/bookings filters by room and date together', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/bookings')
      .query({ room: 'R301', date: '2026-12-08' })
      .expect(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].room).toBe('R301');
    expect(res.body.data[0].date).toBe('2026-12-08');
  });

  it('GET /v1/bookings returns 400 when date format is invalid', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/bookings')
      .query({ date: '08-12-2026' })
      .expect(400);
    expect(res.body).toHaveProperty('statusCode', 400);
    expect(res.body).toHaveProperty('message');
  });

  it('GET /v1/bookings/search searches bookedBy case-insensitively', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/bookings/search')
      .query({ q: 'somchai' })
      .expect(200);
    expect(res.body.data.length).toBe(2);
  });

  it('POST / PATCH / DELETE / 404 flow works with validation', async () => {
    await request(app.getHttpServer())
      .post('/v1/bookings')
      .send({ room: 'R301', bookedBy: 'Mali', date: '2026-12-12', startHour: 20, hours: 2 })
      .expect(400);

    const created = await request(app.getHttpServer())
      .post('/v1/bookings')
      .send({ room: 'R401', bookedBy: 'Mali', date: '2026-12-12', startHour: 10, hours: 2 })
      .expect(201);
    expect(created.body.id).toBe(11);

    const updated = await request(app.getHttpServer())
      .patch('/v1/bookings/11')
      .send({ startHour: 14 })
      .expect(200);
    expect(updated.body.startHour).toBe(14);

    await request(app.getHttpServer()).delete('/v1/bookings/11').expect(204);
    await request(app.getHttpServer()).get('/v1/bookings/11').expect(404);
  });
});
