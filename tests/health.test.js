const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('returns OK and current version', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'OK', version: '1.0.0' });
  });
});
