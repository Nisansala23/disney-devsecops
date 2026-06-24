const request = require('supertest');
const app = require('../src/index');

describe('API Service', () => {
  // Root endpoint
  test('GET / should return service info', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Disney Streaming API Service');
  });

  // Movies endpoints
  test('GET /movies should return all movies', async () => {
    const res = await request(app).get('/movies');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  test('GET /movies/:id should return a single movie', async () => {
    const res = await request(app).get('/movies/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.data.title).toBe('The Avengers');
  });

  test('GET /movies/:id with invalid id should return 404', async () => {
    const res = await request(app).get('/movies/999');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  // Health endpoints
  test('GET /health should return ok status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /health/metrics should return prometheus metrics', async () => {
    const res = await request(app).get('/health/metrics');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('api_service_up');
  });
});
