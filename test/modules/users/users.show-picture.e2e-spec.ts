import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import * as request from 'supertest';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from './factory/users.factory';
import { ProfilePictureFactory } from './factory/profile-picture.factory';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { ProfilePictureRepository } from '../../../src/modules/users/repository/profile-picture.repository';
import { Resources } from '../../../src/exceptions/implementation/resource.exception.enum';
import { ResourcesFields } from '../../../src/exceptions/implementation/resource-field.exception.enum';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { ulid } from 'ulid';

describe('Users (e2e) - Show Picture', () => {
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

  describe('/api/v1/users/:userId/picture/:pictureNameId (GET)', () => {
    it('should return the user picture successfully', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      const pfp = await ProfilePictureFactory.generate(user.id);
      await app.get(ProfilePictureRepository).save(user.id, pfp);

      const response = await request(app.getHttpServer())
        .get(`/api/v1/users/${user.id}/picture/${pfp.fileName}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toContain('image/');
      expect(response.body).toBeDefined();
    });

    it('should throw user not found', async () => {
      const userId = ulid();
      const pictureNameId = ulid();

      const response = await request(app.getHttpServer())
        .get(`/api/v1/users/${userId}/picture/${pictureNameId}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { body } = response;
      const resDto = body as ProblemDetails;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(userId);
      expect(resDto.detail).toContain(Resources.USER);
      expect(resDto.detail).toContain(ResourcesFields.ID);
    });

    it('should throw profile picture not found', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      const pictureNameId = ulid();

      const response = await request(app.getHttpServer())
        .get(`/api/v1/users/${user.id}/picture/${pictureNameId}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { body } = response;
      const resDto = body as ProblemDetails;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(Resources.PROFILE_PICTURE);
      expect(resDto.detail).toContain(ResourcesFields.PICTURE_NAME_ID);
      expect(resDto.detail).toContain(pictureNameId);
    });
  });
});
