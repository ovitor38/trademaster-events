import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import * as request from 'supertest';
import { UsersFactory } from '../users/factory/users.factory';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { ForgotPasswordRequestDto } from '../../../src/modules/auth/dto/req/forgot-password-request.dto';

describe('Auth Forgot Password (e2e)', () => {
  let app: INestApplication;
  let testAppManager: TestAppManager;

  beforeAll(async () => {
    testAppManager = await TestAppManager.getInstance();
    app = testAppManager.getApp();
  });

  afterAll(async () => {
    testAppManager.teardown();
  });

  afterEach(async () => {
    await testAppManager.truncateDb();
  });

  describe('/api/v1/auth/forgot-password-request (POST)', () => {
    it('request forgot password', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);

      const requestDto: ForgotPasswordRequestDto = {
        email: user.email,
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/forgot-password-request')
        .send(requestDto);

      const { status } = response;

      expect(status).toBe(204);
    });

    it('request forgot password (user not found)', async () => {
      const user = await UsersFactory.userA();
      const spyOnFindByEmail = jest.spyOn(
        app.get(UsersRepository),
        'findByEmail',
      );

      const requestDto: ForgotPasswordRequestDto = {
        email: user.email,
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/forgot-password-request')
        .send(requestDto);
      const { status } = response;

      expect(status).toBe(204);
      expect(spyOnFindByEmail).toHaveBeenCalledWith(user.email);
      expect(spyOnFindByEmail).toHaveReturnedWith(Promise.resolve(null));
    });
  });
});
