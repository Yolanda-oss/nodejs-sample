var request = require('supertest');
var app = require('../app');

describe('nodejs-sample app', function () {
  it('GET / should return Hello World', function (done) {
    request(app)
      .get('/')
      .expect(200)
      .expect('Hello World', done);
  });

  it('GET /fib?n=10 should return 55', function (done) {
    request(app)
      .get('/fib?n=10')
      .expect(200)
      .expect('55', done);
  });

  it('GET /fib?n=0 should return 0', function (done) {
    request(app)
      .get('/fib?n=0')
      .expect(200)
      .expect('0', done);
  });

  it('GET /fib?n=11 should return an error', function (done) {
    request(app)
      .get('/fib?n=11')
      .expect(500)
      .expect('n should <= 10', done);
  });
});
