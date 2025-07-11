import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from './factory/users.factory';
import * as request from 'supertest';
import { ListEmployeeResDto } from '../../../src/modules/users/dto/res/list-employee.dto';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { UsersRolesRepository } from '../../../src/modules/users/repository/users-roles.repository';
import { WorkplaceMapper } from '../../../src/modules/users/mapper/workplace.mapper';
import { Workplace } from '../../../src/modules/users/dto/workplace.enum';
import { ProfilePictureFactory } from './factory/profile-picture.factory';
import { ProfilePictureRepository } from '../../../src/modules/users/repository/profile-picture.repository';

describe('Users List (e2e)', () => {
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

  describe('/api/v1/users (GET)', () => {
    it('empty list', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/users')
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { status, body } = response;

      expect(status).toBe(200);
      expect(body).toBeInstanceOf(Array);
      expect(body.length).toBe(1); // test user
      expect(body[0].id).toBe(authenticated.id);
    });

    it('users list', async () => {
      const userA = await UsersFactory.userA();
      const userB = await UsersFactory.userB();
      const pictureB = await ProfilePictureFactory.generate(userB.id);
      userB.pictureUrl = pictureB.fileName;
      await app.get(UsersRepository).save(userA);
      await app.get(UsersRepository).save(userB);
      await app.get(UsersRolesRepository).saveList(userA.id, userA.roles);
      await app.get(UsersRolesRepository).saveList(userB.id, userB.roles);
      await app.get(ProfilePictureRepository).save(userB.id, pictureB);

      const response = await request(app.getHttpServer())
        .get('/api/v1/users')
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`);

      const { status, body } = response;
      const resDto = body as ListEmployeeResDto[];

      expect(status).toBe(200);
      expect(resDto.length).toBe(3); // test user + 2 created users

      const resUserA = resDto.find((user) => user.id === userA.id);
      const resUserB = resDto.find((user) => user.id === userB.id);

      expect(resUserA).toBeDefined();
      expect(resUserA!.id).toBe(userA.id);
      expect(resUserA!.name).toBe(userA.name);
      expect(resUserA!.pictureUrl).toBeFalsy();
      expect(resUserA!.email).toBe(userA.email);
      expect(resUserA!.workplace).toBe(
        WorkplaceMapper.toName(
          Workplace[userA.workplace as keyof typeof Workplace],
        ),
      );
      expect(resUserA!.position).toBe(userA.position);
      expect(resUserA!.roles.length).toBe(userA.roles.length);

      expect(resUserB).toBeDefined();
      expect(resUserB!.pictureUrl).toBeTruthy();
      expect(resUserB!.id).toBe(userB.id);
      expect(resUserB!.name).toBe(userB.name);
      expect(resUserB!.email).toBe(userB.email);
      expect(resUserB!.workplace).toBe(
        WorkplaceMapper.toName(
          Workplace[userB.workplace as keyof typeof Workplace],
        ),
      );
      expect(resUserB!.position).toBe(userB.position);
      expect(resUserB!.roles.length).toBe(userB.roles.length);
    });
  });
});
