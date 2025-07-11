import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import * as request from 'supertest';
import { UsersFactory } from '../users/factory/users.factory';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { ForgotPasswordRequestRepository } from '../../../src/modules/auth/repositories/forgot-pwd-request.repository';
import { ForgotPasswordResetDto } from '../../../src/modules/auth/dto/req/forgot-password-reset.dto';
import { ForgotPasswordFactory } from './factory/forgot-pwd.factory';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { AuthExceptionRegistry } from '../../../src/exceptions/implementation/auth.exception';
import { AuthExceptionType } from '../../../src/exceptions/implementation/auth.exception.enum';
import { ulid } from 'ulid';

describe('Auth Forgot Password Reset (e2e)', () => {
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

  describe('/api/v1/auth/forgot-password-reset (POST)', () => {
    it('reset password', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      const forgotPwdReq = ForgotPasswordFactory.generate(user.id);
      const forgotPwdRepo = app.get(ForgotPasswordRequestRepository);
      await forgotPwdRepo.save(forgotPwdReq, user.id);
      const spyOnUpdatePassword = jest.spyOn(
        app.get(UsersRepository),
        'updatePasswordById',
      );
      const spyOnUpdateRequest = jest.spyOn(forgotPwdRepo, 'updateById');

      const resetDto: ForgotPasswordResetDto = {
        password: 'Senha@02',
        passwordConfirmation: 'Senha@02',
      };

      const response = await request(app.getHttpServer())
        .post(`/api/v1/auth/forgot-password-reset/${forgotPwdReq.token}`)
        .send(resetDto);

      const { status } = response;

      expect(status).toBe(204);
      const updatedRequest = await forgotPwdRepo.findByToken(
        forgotPwdReq.token,
      );
      const updatedUser = await app.get(UsersRepository).findById(user.id);
      expect(updatedRequest!.isRequestUsed()).toBeTruthy();
      expect(spyOnUpdatePassword).toHaveBeenCalledWith(
        user.id,
        updatedUser!.password,
      );
      expect(spyOnUpdateRequest).toHaveBeenCalledWith(updatedRequest);
    });

    it('throw password mismatch', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      const forgotPwdReq = ForgotPasswordFactory.generate(user.id);
      const forgotPwdRepo = app.get(ForgotPasswordRequestRepository);
      await forgotPwdRepo.save(forgotPwdReq, user.id);

      const resetDto: ForgotPasswordResetDto = {
        password: 'Senha@02',
        passwordConfirmation: 'Senha@03',
      };

      const response = await request(app.getHttpServer())
        .post(`/api/v1/auth/forgot-password-reset/${forgotPwdReq.token}`)
        .send(resetDto);

      const { status, body } = response;
      const resDto = body as ProblemDetails;

      expect(status).toBe(400);
      expect(resDto.status).toBe(400);
      const authExceptionRegistry = new AuthExceptionRegistry();
      const exception = authExceptionRegistry.getDetails(
        AuthExceptionType.PASSWORD_MISMATCH,
      );
      expect(resDto.detail).toContain(exception.messageTemplate());
    });

    it('throw invalid token', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      const forgotPwdReq = ForgotPasswordFactory.generate(user.id);
      const forgotPwdRepo = app.get(ForgotPasswordRequestRepository);
      await forgotPwdRepo.save(forgotPwdReq, user.id);

      const resetDto: ForgotPasswordResetDto = {
        password: 'Senha@02',
        passwordConfirmation: 'Senha@02',
      };
      const forgotPwdReqToken = ulid();

      const response = await request(app.getHttpServer())
        .post(`/api/v1/auth/forgot-password-reset/${forgotPwdReqToken}`)
        .send(resetDto);

      const { status, body } = response;
      const resDto = body as ProblemDetails;

      expect(status).toBe(401);
      expect(resDto.status).toBe(401);
      const authExceptionRegistry = new AuthExceptionRegistry();
      const exception = authExceptionRegistry.getDetails(
        AuthExceptionType.INVALID_TOKEN,
      );
      expect(resDto.detail).toContain(exception.messageTemplate());
    });

    it('throw token already used', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      const forgotPwdReq = ForgotPasswordFactory.generate(user.id);
      forgotPwdReq.isUsed = true;
      const forgotPwdRepo = app.get(ForgotPasswordRequestRepository);
      await forgotPwdRepo.save(forgotPwdReq, user.id);

      const resetDto: ForgotPasswordResetDto = {
        password: 'Senha@02',
        passwordConfirmation: 'Senha@02',
      };

      const response = await request(app.getHttpServer())
        .post(`/api/v1/auth/forgot-password-reset/${forgotPwdReq.token}`)
        .send(resetDto);

      const { status, body } = response;
      const resDto = body as ProblemDetails;

      expect(status).toBe(409);
      expect(resDto.status).toBe(409);
      const authExceptionRegistry = new AuthExceptionRegistry();
      const exception = authExceptionRegistry.getDetails(
        AuthExceptionType.TOKEN_ALREADY_USED,
      );
      expect(resDto.detail).toContain(exception.messageTemplate());
      expect(forgotPwdReq.isRequestUsed()).toBeTruthy();
    });

    it('throw token expired', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      const forgotPwdReq = ForgotPasswordFactory.generate(user.id);
      const expiresInMinutes = forgotPwdReq.configExpiresInMinutes;
      const finalExpirationTime = (expiresInMinutes + 1) * 60 * 1000;
      forgotPwdReq.expiresAt = new Date(Date.now() - finalExpirationTime);
      const forgotPwdRepo = app.get(ForgotPasswordRequestRepository);
      await forgotPwdRepo.save(forgotPwdReq, user.id);

      const resetDto: ForgotPasswordResetDto = {
        password: 'Senha@02',
        passwordConfirmation: 'Senha@02',
      };

      const response = await request(app.getHttpServer())
        .post(`/api/v1/auth/forgot-password-reset/${forgotPwdReq.token}`)
        .send(resetDto);

      const { status, body } = response;
      const resDto = body as ProblemDetails;

      expect(status).toBe(409);
      expect(resDto.status).toBe(409);
      const authExceptionRegistry = new AuthExceptionRegistry();
      const exception = authExceptionRegistry.getDetails(
        AuthExceptionType.TOKEN_EXPIRED,
      );
      expect(resDto.detail).toContain(exception.messageTemplate());
      expect(forgotPwdReq.isRequestExpired()).toBeTruthy();
    });
  });
});
