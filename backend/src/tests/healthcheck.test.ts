import supertest from "supertest"
import app from "../index"

describe('GET /healthcheck', function() {
  it('responds with json', async () => {
    await supertest(app)
      .get('/healthcheck')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(200);
  });
});