import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from './factory/users.factory';
import * as request from 'supertest';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { ShowEmployeeResDto } from '../../../src/modules/users/dto/res/show-employee.dto';
import { UpdateEmployeeDto } from '../../../src/modules/users/dto/req/update-employee.dto';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { ulid } from 'ulid';
import { WorkplaceMapper } from '../../../src/modules/users/mapper/workplace.mapper';
import { Workplace } from '../../../src/modules/users/dto/workplace.enum';
import { UsersRolesRepository } from '../../../src/modules/users/repository/users-roles.repository';
import { TestUtils } from '../../utils/test.utils';
import { RolesEnum } from '../../../src/modules/roles/models/role.model';
import { Resources } from '../../../src/exceptions/implementation/resource.exception.enum';
import { ResourcesFields } from '../../../src/exceptions/implementation/resource-field.exception.enum';

describe('Users Update (e2e)', () => {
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

  describe('/api/v1/users/:id (PATCH)', () => {
    it('throw user not found', async () => {
      const userId = ulid();
      const updateDto: UpdateEmployeeDto = { name: 'John W. Doe' };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/users/${userId}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { body } = response;
      const resDto = body as ProblemDetails;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(userId);
      expect(resDto.detail).toContain(Resources.USER);
      expect(resDto.detail).toContain(ResourcesFields.ID);
    });

    it('update user', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);

      const userB = await UsersFactory.userB();

      const updateDto: UpdateEmployeeDto = {
        name: userB.name,
        email: userB.email,
        cpf: userB.cpf,
        workplace: Workplace[userB.workplace as keyof typeof Workplace],
        position: userB.position,
        phone: userB.phone,
        birthdate: userB.birthdate,
        notes: userB.notes,
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowEmployeeResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(user.id);
      expect(resDto.name).toBe(updateDto.name);
      expect(resDto.email).toBe(updateDto.email);
      expect(resDto.cpf).toBe(updateDto.cpf);
      expect(resDto.workplace).toBe(
        WorkplaceMapper.toName(updateDto.workplace!),
      );
      expect(resDto.position).toBe(updateDto.position);
      expect(resDto.phone).toBe(updateDto.phone);
      expect(TestUtils.dateToString(resDto.birthdate)).toBe(
        TestUtils.dateToString(updateDto.birthdate!),
      );
      expect(resDto.notes).toBe(updateDto.notes);
    });

    it('update user maintain role', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);

      const updateDto: UpdateEmployeeDto = {
        roles: user.roles.map((role) => role.role.enumValue),
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowEmployeeResDto;

      expect(status).toBe(200);
      expect(resDto.roles.pop()!.enumValue).toEqual(updateDto.roles!.pop());
    });

    it('update user new role', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);

      const newRole = RolesEnum.OPERATIONAL;
      const updateDto: UpdateEmployeeDto = {
        roles: [...user.roles.map((role) => role.role.enumValue), newRole],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowEmployeeResDto;

      expect(status).toBe(200);
      expect(resDto.roles.pop()!.enumValue).toContain(newRole);
    });

    it('update user delete role', async () => {
      const user = await UsersFactory.userA();
      await app.get(UsersRepository).save(user);
      await app.get(UsersRolesRepository).saveList(user.id, user.roles);

      const updateDto: UpdateEmployeeDto = {
        roles: [],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/users/${user.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowEmployeeResDto;

      expect(status).toBe(200);
      expect(resDto.roles).toEqual([]);
    });
  });
});
