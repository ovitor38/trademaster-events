import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import * as request from 'supertest';
import { UsersFactory } from '../users/factory/users.factory';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { LoginEmployeeDto } from '../../../src/modules/auth/dto/req/login-user.dto';
import { LoginEmployeeResDto } from '../../../src/modules/auth/dto/res/login-user.dto';
import { AuthExceptionRegistry } from '../../../src/exceptions/implementation/auth.exception';
import { AuthExceptionType } from '../../../src/exceptions/implementation/auth.exception.enum';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { AuthRepository } from '../../../src/modules/auth/repositories/auth.repository';

describe('Auth Login (e2e)', () => {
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

  describe('/api/v1/auth/login (POST)', () => {
    it('login user', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);

      const requestDto: LoginEmployeeDto = {
        email: user.email,
        password: 'Senha@01',
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send(requestDto);

      const { status, body } = response;
      const responseDto = body as LoginEmployeeResDto;

      expect(status).toBe(201);
      expect(responseDto.accessToken).toBeDefined();
      const existsAuth = await app
        .get(AuthRepository)
        .existsByToken(responseDto.accessToken);
      expect(existsAuth).toBeTruthy();
    });

    it('throw invalid credentials (user not found)', async () => {
      const user = await UsersFactory.userA();

      const requestDto: LoginEmployeeDto = {
        email: user.email,
        password: 'Senha@01',
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send(requestDto);

      const { status, body } = response;
      const resDto = body as ProblemDetails;

      expect(status).toBe(401);
      expect(resDto.status).toBe(401);
      const authExceptionRegistry = new AuthExceptionRegistry();
      const exception = authExceptionRegistry.getDetails(
        AuthExceptionType.INVALID_CREDENTIALS,
      );
      expect(resDto.detail).toContain(exception.messageTemplate());
    });

    it('throw invalid credentials (invalid password)', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);

      const requestDto: LoginEmployeeDto = {
        email: user.email,
        password: 'InvalidPassword',
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send(requestDto);

      const { status, body } = response;
      const resDto = body as ProblemDetails;

      expect(status).toBe(401);
      expect(resDto.status).toBe(401);
      const authExceptionRegistry = new AuthExceptionRegistry();
      const exception = authExceptionRegistry.getDetails(
        AuthExceptionType.INVALID_CREDENTIALS,
      );
      expect(resDto.detail).toContain(exception.messageTemplate());
    });
  });
});
