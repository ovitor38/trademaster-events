import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import * as request from 'supertest';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from './factory/users.factory';
import { PictureFactory } from '../../utils/picture.factory';
import { FileManager } from '../../../src/utils/file-manager';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { UsersRolesRepository } from '../../../src/modules/users/repository/users-roles.repository';
import { ProfilePictureRepository } from '../../../src/modules/users/repository/profile-picture.repository';
import { ProfilePictureFactory } from './factory/profile-picture.factory';
import { Resources } from '../../../src/exceptions/implementation/resource.exception.enum';
import { ResourcesFields } from '../../../src/exceptions/implementation/resource-field.exception.enum';
import { ulid } from 'ulid';
import { FileFactory } from '../../utils/file.factory';

describe('Users (e2e) - Update Picture', () => {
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

  describe('/api/v1/users/:id/picture (PUT)', () => {
    it('update user picture successfully (replace)', async () => {
      const user = await UsersFactory.userA();
      const pfp = await ProfilePictureFactory.generate(user.id);
      user.pictureUrl = pfp.fileName;
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);
      await app.get(ProfilePictureRepository).save(user.id, pfp);
      const spyOnFileManagerWrite = jest.spyOn(FileManager, 'write');
      const spyOnFileManagerDelete = jest.spyOn(FileManager, 'delete');
      const newPicture = await PictureFactory.generatePicture();

      const response = await request(app.getHttpServer())
        .put(`/api/v1/users/${user.id}/picture`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .attach('file', newPicture[0]);
      const { status, body } = response;

      expect(status).toBe(200);
      expect(body.pictureUrl).toBeTruthy();
      expect(body.pictureUrl).toContain(user.id);
      expect(body.pictureUrl).not.toContain(pfp.fileName);
      expect(spyOnFileManagerDelete).toHaveBeenCalledWith(expect.any(String));
      expect(spyOnFileManagerWrite).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        expect.any(Buffer),
      );

      const pictureUrl = `/api/v1${body.pictureUrl.split('/api/v1')[1]}`;
      const showPicture = await request(app.getHttpServer()).get(pictureUrl);
      expect(showPicture.status).toBe(200);
    });

    it('update user picture successfully (create)', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);
      const spyOnFindPicture = jest.spyOn(
        app.get(ProfilePictureRepository),
        'findByUserId',
      );
      const spyOnFileManagerWrite = jest.spyOn(FileManager, 'write');
      const spyOnSavePicture = jest.spyOn(
        app.get(ProfilePictureRepository),
        'save',
      );
      const spyOnUpdateUser = jest.spyOn(
        app.get(UsersRepository),
        'updateById',
      );

      const newPicture = await PictureFactory.generatePicture();

      const response = await request(app.getHttpServer())
        .put(`/api/v1/users/${user.id}/picture`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .attach('file', newPicture[0]);
      const { status, body } = response;

      expect(status).toBe(201);
      expect(body.pictureUrl).toBeTruthy();
      expect(body.pictureUrl).toContain(user.id);
      expect(spyOnFindPicture).toHaveBeenCalledWith(user.id);
      expect(spyOnFindPicture).toHaveReturnedWith(Promise.resolve(null));
      expect(spyOnFileManagerWrite).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        expect.any(Buffer),
      );
      expect(spyOnSavePicture).toHaveBeenCalledWith(
        user.id,
        expect.any(Object),
      );
      expect(spyOnUpdateUser).toHaveBeenCalledWith(
        user.id,
        expect.objectContaining({
          pictureUrl: expect.any(String),
        }),
      );

      const pictureUrl = `/api/v1${body.pictureUrl.split('/api/v1')[1]}`;
      const showPicture = await request(app.getHttpServer()).get(pictureUrl);
      expect(showPicture.status).toBe(200);
    });

    it('throw invalid file type', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);

      const file = await FileFactory.generateFile('txt', 1);

      const response = await request(app.getHttpServer())
        .put(`/api/v1/users/${user.id}/picture`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .attach('file', file[0]);

      const { status } = response;

      expect(status).toBe(400);
    });

    it('throw user not found', async () => {
      const userId = ulid();
      const newPicture = await PictureFactory.generatePicture();

      const response = await request(app.getHttpServer())
        .put(`/api/v1/users/${userId}/picture`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .attach('file', newPicture[0]);

      const { body } = response;
      const resDto = body as ProblemDetails;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(userId);
      expect(resDto.detail).toContain(Resources.USER);
      expect(resDto.detail).toContain(ResourcesFields.ID);
    });
  });
});
