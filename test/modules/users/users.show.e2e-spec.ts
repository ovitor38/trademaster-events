import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from './factory/users.factory';
import * as request from 'supertest';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { ShowEmployeeResDto } from '../../../src/modules/users/dto/res/show-employee.dto';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { ulid } from 'ulid';
import { WorkplaceMapper } from '../../../src/modules/users/mapper/workplace.mapper';
import { Workplace } from '../../../src/modules/users/dto/workplace.enum';
import { UsersRolesRepository } from '../../../src/modules/users/repository/users-roles.repository';
import { TestUtils } from '../../utils/test.utils';
import { ProfilePictureFactory } from './factory/profile-picture.factory';
import { ProfilePictureRepository } from '../../../src/modules/users/repository/profile-picture.repository';

describe('Users Show (e2e)', () => {
  let app: INestApplication;
  let testAppManager: TestAppManager;
  let authFactory: AuthFactory;
  let authenticated: AuthenticatedModel;

  beforeAll(async () => {
    testAppManager = await TestAppManager.getInstance();
    app = testAppManager.getApp();
    authFactory = new AuthFactory(app);
  });

  afterAll(async () => {
    testAppManager.teardown();
  });

  beforeEach(async () => {
    const user = await UsersFactory.testUser();
    authenticated = await authFactory.sampleAuthUser(user);
  });

  afterEach(async () => {
    await testAppManager.truncateDb();
  });

  describe('/api/v1/users/:id (GET)', () => {
    it('throw user not found', async () => {
      const userId = ulid();

      const response = await request(app.getHttpServer())
        .get(`/api/v1/users/${userId}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { body } = response;
      const resDto = body as ProblemDetails;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(userId);
    });

    it('show user (no picture)', async () => {
      const user = await UsersFactory.userB();
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);

      const response = await request(app.getHttpServer())
        .get(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { status, body } = response;
      const resDto = body as ShowEmployeeResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(user.id);
      expect(resDto.name).toBe(user.name);
      expect(resDto.pictureUrl).toBeFalsy();
      expect(resDto.email).toBe(user.email);
      expect(resDto.cpf).toBe(user.cpf);
      expect(resDto.workplace).toBe(
        WorkplaceMapper.toName(
          Workplace[user.workplace as keyof typeof Workplace],
        ),
      );
      expect(resDto.position).toBe(user.position);
      expect(resDto.roles.length).toBe(user.roles.length);
      expect(resDto.phone).toBe(user.phone);
      expect(TestUtils.dateToString(resDto.birthdate)).toBe(
        TestUtils.dateToString(user.birthdate!),
      );
      expect(resDto.notes).toBe(user.notes);
    });

    it('show user (with picture)', async () => {
      const user = await UsersFactory.userB();
      const picture = await ProfilePictureFactory.generate(user.id);
      user.pictureUrl = picture.fileName;
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);
      await app.get(ProfilePictureRepository).save(user.id, picture);

      const response = await request(app.getHttpServer())
        .get(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { status, body } = response;
      const resDto = body as ShowEmployeeResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(user.id);
      expect(resDto.name).toBe(user.name);
      expect(resDto.pictureUrl).toBeTruthy();
      expect(resDto.email).toBe(user.email);
      expect(resDto.cpf).toBe(user.cpf);
      expect(resDto.workplace).toBe(
        WorkplaceMapper.toName(
          Workplace[user.workplace as keyof typeof Workplace],
        ),
      );
      expect(resDto.position).toBe(user.position);
      expect(resDto.roles.length).toBe(user.roles.length);
      expect(resDto.phone).toBe(user.phone);
      expect(TestUtils.dateToString(resDto.birthdate)).toBe(
        TestUtils.dateToString(user.birthdate!),
      );
      expect(resDto.notes).toBe(user.notes);
    });
  });
});
