import assert from 'node:assert/strict';
import test from 'node:test';
import request from 'supertest';
import { createApp } from './app.js';

const app = createApp();

test('GET /api/health reports a healthy API', async () => {
  const response = await request(app).get('/api/health');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('GET /api/health responds with JSON', async () => {
  const response = await request(app).get('/api/health');

  assert.match(response.headers['content-type'], /^application\/json\b/);
});

test('protected drive endpoints reject requests without a bearer token', async () => {
  const response = await request(app).get('/api/drives');

  assert.equal(response.status, 401);
  assert.equal(response.body.message, 'Authentication required');
});

test('registration rejects invalid input before reaching persistence', async () => {
  const response = await request(app).post('/api/auth/register').send({ email: 'not-an-email', password: 'short' });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, 'Validation failed');
  assert.ok(Array.isArray(response.body.details));
});
