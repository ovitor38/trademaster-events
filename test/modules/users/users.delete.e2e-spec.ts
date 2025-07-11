import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from './factory/users.factory';
import * as request from 'supertest';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { ulid } from 'ulid';
import { ProfilePictureFactory } from './factory/profile-picture.factory';
import { ProfilePictureRepository } from '../../../src/modules/users/repository/profile-picture.repository';
import { FileManager } from '../../../src/utils/file-manager';
import { UsersRolesRepository } from '../../../src/modules/users/repository/users-roles.repository';

describe('Users Delete (e2e)', () => {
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

  describe('/api/v1/users/:id (DELETE)', () => {
    it('throw user not found', async () => {
      const userId = ulid();

      const response = await request(app.getHttpServer())
        .delete(`/api/v1/users/${userId}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { body } = response;
      const resDto = body as ProblemDetails;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(userId);
    });

    it('delete user', async () => {
      const user = await UsersFactory.userB();
      await app.get(UsersRepository).save(user);

      const response = await request(app.getHttpServer())
        .delete(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      expect(response.status).toBe(204);

      const findUser = await app.get(UsersRepository).findById(user.id);
      expect(findUser).toBeNull();
    });

    it('delete user with picture', async () => {
      const user = await UsersFactory.userB();
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);
      const pfp = await ProfilePictureFactory.generate(user.id);
      await app.get(ProfilePictureRepository).save(user.id, pfp);
      const spyOnFileManagerDelete = jest.spyOn(FileManager, 'delete');

      const response = await request(app.getHttpServer())
        .delete(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      expect(response.status).toBe(204);
      expect(spyOnFileManagerDelete).toHaveBeenCalledWith(pfp.filePath);
      const existsUser = await app.get(UsersRepository).findById(user.id);
      expect(existsUser).toBeNull();
    });
  });
});
