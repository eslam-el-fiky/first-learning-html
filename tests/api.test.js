import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import request from 'supertest';
import { createApp } from '../server/app.js';

describe('Watch Store API', () => {
  const savedMessages = [];
  const app = createApp({
    messageStore: {
      async create(message) {
        savedMessages.push(message);
      },
    },
  });

  after(() => savedMessages.splice(0));

  it('returns a healthy status for deployment checks', async () => {
    const response = await request(app).get('/health');

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, { status: 'ok' });
  });

  it('returns the product catalog', async () => {
    const response = await request(app).get('/api/products');

    assert.equal(response.status, 200);
    assert.equal(response.body.products.length, 3);
    assert.equal(response.body.products[0].id, 'classic-watch');
  });

  it('validates contact messages and persists valid submissions', async () => {
    const invalid = await request(app)
      .post('/api/contact')
      .send({ name: 'Taylor', email: 'not-an-email', message: 'Hello' });
    assert.equal(invalid.status, 400);
    assert.equal(savedMessages.length, 0);

    const accepted = await request(app)
      .post('/api/contact')
      .send({ name: ' Taylor ', email: 'taylor@example.com', message: ' Hello store ' });

    assert.equal(accepted.status, 201);
    assert.deepEqual(savedMessages.at(-1), {
      name: 'Taylor',
      email: 'taylor@example.com',
      message: 'Hello store',
    });
  });
});
