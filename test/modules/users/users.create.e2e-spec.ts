import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import { CreateEmployeeDto } from '../../../src/modules/users/dto/req/create-employee.dto';
import { TestUtils } from '../../utils/test.utils';
import { ulid } from 'ulid';
import { Workplace } from '../../../src/modules/users/dto/workplace.enum';
import { RolesEnum } from '../../../src/modules/roles/models/role.model';
import * as request from 'supertest';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from './factory/users.factory';
import { CreateEmployeeResDto } from '../../../src/modules/users/dto/res/create-employee.dto';
import { WorkplaceMapper } from '../../../src/modules/users/mapper/workplace.mapper';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { PictureFactory } from '../../utils/picture.factory';
import { ProfilePictureModel } from '../../../src/modules/users/models/profile-picture.model';
import { FileManager } from '../../../src/utils/file-manager';
import { FileFactory } from '../../utils/file.factory';

describe('Users (e2e)', () => {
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

  describe('/api/v1/users (POST)', () => {
    it('throw user email already exists', async () => {
      const commomEmail = 'jane.doe@trademaster.com.br';
      const user = await UsersFactory.userB();
      user.email = commomEmail;
      await app.get(UsersRepository).save(user);

      const employeeDto: CreateEmployeeDto = {
        name: 'Jane Doe',
        email: commomEmail,
        cpf: TestUtils.generateCpf(),
        password: ulid(),
        workplace: Workplace.ESCRITORIO_OSCAR,
        position: 'Designer',
        roles: RolesEnum.OPERATIONAL,
        phone: TestUtils.generatePhone(),
        birthdate: TestUtils.generateDate(),
        notes: ulid(),
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/users')
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .field('name', employeeDto.name)
        .field('email', employeeDto.email)
        .field('cpf', employeeDto.cpf)
        .field('password', employeeDto.password)
        .field('workplace', employeeDto.workplace)
        .field('position', employeeDto.position)
        .field('roles', employeeDto.roles)
        .field('phone', employeeDto.phone!)
        .field('birthdate', TestUtils.dateToString(employeeDto.birthdate!))
        .field('notes', employeeDto.notes!);

      const { body } = response;
      const resDto = body as ProblemDetails;

      expect(resDto.status).toBe(409);
      expect(resDto.detail).toContain(employeeDto.email);
    });

    it('create a new user (no picture)', async () => {
      const employeeDto: CreateEmployeeDto = {
        name: 'John Doe',
        email: 'john.doe@trademaster.com.br',
        cpf: TestUtils.generateCpf(),
        password: ulid(),
        workplace: Workplace.ESCRITORIO_OSCAR,
        position: 'Fotógrafo',
        roles: RolesEnum.OPERATIONAL,
        phone: TestUtils.generatePhone(),
        birthdate: TestUtils.generateDate(),
        notes: ulid(),
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/users')
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .field('name', employeeDto.name)
        .field('email', employeeDto.email)
        .field('cpf', employeeDto.cpf)
        .field('password', employeeDto.password)
        .field('workplace', employeeDto.workplace)
        .field('position', employeeDto.position)
        .field('roles', employeeDto.roles)
        .field('phone', employeeDto.phone!)
        .field('birthdate', TestUtils.dateToString(employeeDto.birthdate!))
        .field('notes', employeeDto.notes!);

      const { status, body } = response;
      const resDto = body as CreateEmployeeResDto;

      expect(status).toBe(201);
      expect(resDto.id).toBeDefined();
      expect(resDto.name).toBe(employeeDto.name);
      expect(resDto.email).toBe(employeeDto.email);
      expect(resDto.cpf).toBe(employeeDto.cpf);
      expect(resDto.workplace).toBe(
        WorkplaceMapper.toName(employeeDto.workplace),
      );
      expect(resDto.position).toBe(employeeDto.position);
      expect(resDto.roles.length).toBe(1);
      expect(resDto.roles[0].enumValue).toBe(employeeDto.roles);
      expect(resDto.phone).toBe(employeeDto.phone);
      expect(TestUtils.dateToString(resDto.birthdate)).toBe(
        TestUtils.dateToString(employeeDto.birthdate!),
      );
      expect(resDto.notes).toBe(employeeDto.notes);
      expect(resDto.pictureUrl).toBeFalsy();
    });

    it('create a new user (with picture)', async () => {
      const newPicture = await PictureFactory.generatePicture();
      const employeeDto: CreateEmployeeDto = {
        name: 'Jane Doe',
        email: 'jane.doe@trademaster.com.br',
        cpf: TestUtils.generateCpf(),
        password: ulid(),
        workplace: Workplace.ESCRITORIO_OSCAR,
        position: 'Designer',
        roles: RolesEnum.OPERATIONAL,
        phone: TestUtils.generatePhone(),
        birthdate: TestUtils.generateDate(),
        notes: ulid(),
        file: newPicture[0],
      };
      const spyOnFileManagerWrite = jest.spyOn(FileManager, 'write');
      const spyOnBuildFileAndFolder = jest.spyOn(
        ProfilePictureModel.prototype,
        'buildFileAndFolder',
      );

      const response = await request(app.getHttpServer())
        .post('/api/v1/users')
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .attach('file', employeeDto.file)
        .field('name', employeeDto.name)
        .field('email', employeeDto.email)
        .field('cpf', employeeDto.cpf)
        .field('password', employeeDto.password)
        .field('workplace', employeeDto.workplace)
        .field('position', employeeDto.position)
        .field('roles', employeeDto.roles)
        .field('phone', employeeDto.phone!)
        .field('birthdate', TestUtils.dateToString(employeeDto.birthdate!))
        .field('notes', employeeDto.notes!);

      const { status, body } = response;
      const resDto = body as CreateEmployeeResDto;

      expect(status).toBe(201);
      expect(resDto.id).toBeDefined();
      expect(resDto.name).toBe(employeeDto.name);
      expect(resDto.email).toBe(employeeDto.email);
      expect(resDto.cpf).toBe(employeeDto.cpf);
      expect(resDto.workplace).toBe(
        WorkplaceMapper.toName(employeeDto.workplace),
      );
      expect(resDto.position).toBe(employeeDto.position);
      expect(resDto.roles.length).toBe(1);
      expect(resDto.roles[0].enumValue).toBe(employeeDto.roles);
      expect(resDto.phone).toBe(employeeDto.phone);
      expect(TestUtils.dateToString(resDto.birthdate)).toBe(
        TestUtils.dateToString(employeeDto.birthdate!),
      );
      expect(resDto.notes).toBe(employeeDto.notes);
      expect(resDto.pictureUrl).toBeTruthy();
      expect(spyOnFileManagerWrite).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        expect.any(Buffer),
      );
      expect(spyOnBuildFileAndFolder).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
      );

      const pictureUrl = `/api/v1${body.pictureUrl.split('/api/v1')[1]}`;
      const showPicture = await request(app.getHttpServer()).get(pictureUrl);
      expect(showPicture.status).toBe(200);
    });

    it('throw invalid file type', async () => {
      const file = await FileFactory.generateFile('txt', 1);
      const employeeDto: CreateEmployeeDto = {
        name: 'Invalid Picture User',
        email: 'invalid.picture@trademaster.com.br',
        cpf: TestUtils.generateCpf(),
        password: ulid(),
        workplace: Workplace.ESCRITORIO_OSCAR,
        position: 'Tester',
        roles: RolesEnum.OPERATIONAL,
        phone: TestUtils.generatePhone(),
        birthdate: TestUtils.generateDate(),
        notes: ulid(),
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/users')
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .attach('file', file[0])
        .field('name', employeeDto.name)
        .field('email', employeeDto.email)
        .field('cpf', employeeDto.cpf)
        .field('password', employeeDto.password)
        .field('workplace', employeeDto.workplace)
        .field('position', employeeDto.position)
        .field('roles', employeeDto.roles)
        .field('phone', employeeDto.phone!)
        .field('birthdate', TestUtils.dateToString(employeeDto.birthdate!))
        .field('notes', employeeDto.notes!);

      const { status } = response;

      expect(status).toBe(400);
    });
  });
});
