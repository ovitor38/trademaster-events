import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { TestAppManager } from './config/test-app-manager.e2e-config';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const testAppManager = await TestAppManager.getInstance();
    app = testAppManager.getApp();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1')
      .expect(200)
      .expect('Hello World!');
  });
});
