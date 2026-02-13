const request = require('supertest');
const { app, resetOrders } = require('../src/server');

beforeEach(() => {
  resetOrders();
});

describe('Orders API', () => {

  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
  });

  test('POST /orders creates order', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ customer: 'Dana', amount: 1000, status: 'new' });

    expect(res.statusCode).toBe(201);
  });

  test('GET /orders default pagination', async () => {
    const res = await request(app).get('/orders');
    expect(res.statusCode).toBe(200);
  });

});
