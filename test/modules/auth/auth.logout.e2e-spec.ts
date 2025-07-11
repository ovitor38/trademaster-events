import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import * as request from 'supertest';
import { AuthFactory } from './factory/auth-factory';
import { AuthRepository } from '../../../src/modules/auth/repositories/auth.repository';
import { AuthExceptionRegistry } from '../../../src/exceptions/implementation/auth.exception';
import { AuthExceptionType } from '../../../src/exceptions/implementation/auth.exception.enum';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { UsersFactory } from '../users/factory/users.factory';

describe('Auth Logout (e2e)', () => {
  let app: INestApplication;
  let testAppManager: TestAppManager;
  let authFactory: AuthFactory;

  beforeAll(async () => {
    testAppManager = await TestAppManager.getInstance();
    app = testAppManager.getApp();
    authFactory = new AuthFactory(app);
  });

  afterAll(async () => {
    testAppManager.teardown();
  });

  afterEach(async () => {
    await testAppManager.truncateDb();
  });

  describe('/api/v1/auth/logout (POST)', () => {
    it('logout user', async () => {
      const user = await UsersFactory.userA();
      const auth = await authFactory.sampleAuthUser(user);

      const response = await request(app.getHttpServer())
        .delete('/api/v1/auth/logout')
        .set('Authorization', `Bearer ${auth.tokenEncoded}`);
      const { status } = response;

      expect(status).toBe(204);
      const existsAuth = await app
        .get(AuthRepository)
        .existsByToken(auth.tokenEncoded);
      expect(existsAuth).toBeFalsy();
    });

    it('throw invalid token', async () => {
      const user = await UsersFactory.userA();
      const auth = await authFactory.sampleAuthUser(user);
      await app.get(AuthRepository).deleteByToken(auth.tokenEncoded);

      const response = await request(app.getHttpServer())
        .delete('/api/v1/auth/logout')
        .set('Authorization', `Bearer ${auth.tokenEncoded}`);

      const { status, body } = response;
      const resDto = body as ProblemDetails;

      // this exception is thrown by the AuthGuard

      expect(status).toBe(401);
      expect(resDto.status).toBe(401);
      const authExceptionRegistry = new AuthExceptionRegistry();
      const exception = authExceptionRegistry.getDetails(
        AuthExceptionType.INVALID_TOKEN,
      );
      expect(resDto.detail).toContain(exception.messageTemplate());
    });
  });
});
