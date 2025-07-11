import { NestApplication } from '@nestjs/core';
import { TestingModule, Test } from '@nestjs/testing';
import { AppModule } from '../../src/app.module';
import { PrismaService } from '../../src/db/prisma/prisma.service';
import { PrismaServiceTest } from './test-db.e2e-config';
import { ConfigService } from '@nestjs/config';
import { nestAppConfig } from '../../src/utils/nest-app.config';
import {
  RoleModel,
  RolesEnum,
} from '../../src/modules/roles/models/role.model';
import { RoleEnumMapper } from '../../src/modules/roles/mapper/role-enum.mapper';
import { RoleMapper } from '../../src/modules/roles/mapper/role.mapper';
import { MailerService } from '../../src/services/mailer/mailer.service';
import { MailerServiceTest } from './test-mailer.e2e-config';
import * as fs from 'fs';
import * as path from 'path';
import { WorkplaceModel } from '../../src/modules/workplaces/models/workplace.model';
import { WorkplaceMapper } from '../../src/modules/workplaces/mapper/workplace.mapper';
import { ProductActionModel } from '../../src/modules/inventories/models/product-action.model';
import { ProductActionMapper } from '../../src/modules/inventories/mapper/product-action.mapper';

export class TestAppManager {
  private static instance: TestAppManager;
  private app: NestApplication;
  private uploadDir: string;

  private constructor() {}

  static async getInstance(): Promise<TestAppManager> {
    if (!TestAppManager.instance) {
      TestAppManager.instance = new TestAppManager();
      await TestAppManager.instance.init();
    }
    return TestAppManager.instance;
  }

  private async init() {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useClass(PrismaServiceTest)
      .overrideProvider(MailerService)
      .useClass(MailerServiceTest)
      .compile();

    const app = moduleFixture.createNestApplication<NestApplication>();

    this.setupUploadTestDirectory(app);

    nestAppConfig(app);

    this.app = app;
    await this.app.init();

    await this.initializeRoleMap(app);
    await this.initializeWorkplaceMap(app);
    await this.initializeProductActionMap(app);
  }

  private setupUploadTestDirectory(app: NestApplication) {
    const tmpDir = path.join(__dirname, '..', '..', '.tmp', 'upload-test');
    this.uploadDir = tmpDir;

    if (!fs.existsSync(tmpDir)) {
      fs.mkdirSync(tmpDir, { recursive: true });
    }

    const configService = app.get(ConfigService);
    configService.set('UPLOAD_DIR', tmpDir);
  }

  private async initializeRoleMap(app: NestApplication) {
    const prisma = app.get(PrismaService);
    const roleMap = new Map<RolesEnum, RoleModel>();
    const roles = await prisma.role.findMany();
    roles.forEach((r) =>
      roleMap.set(RoleEnumMapper.toEnum(r.enum_value)!, RoleMapper.toModel(r)),
    );

    global.__ROLE_MAP__ = roleMap;
  }

  private async initializeWorkplaceMap(app: NestApplication) {
    const prisma = app.get(PrismaService);
    const workplaceMap = new Map<string, WorkplaceModel>();
    const workplaces = await prisma.workplace.findMany();
    workplaces.forEach((w) =>
      workplaceMap.set(w.enum_value, WorkplaceMapper.toModel(w)),
    );

    global.__WORKPLACE_MAP__ = workplaceMap;
  }

  private async initializeProductActionMap(app: NestApplication) {
    const prisma = app.get(PrismaService);
    const productActionMap = new Map<string, ProductActionModel>();
    const productActions = await prisma.productAction.findMany();
    productActions.forEach((p) => {
      productActionMap.set(p.enum_value, ProductActionMapper.toModel(p));
    });

    global.__PRODUCT_ACTION_MAP__ = productActionMap;
  }

  getApp(): NestApplication {
    return this.app;
  }

  teardown(): void {
    if (fs.existsSync(this.uploadDir)) {
      fs.rmSync(this.uploadDir, { recursive: true });
    }
    this.app.close();
  }

  async truncateDb(): Promise<void> {
    const prismaService = this.app.get(PrismaService);
    await prismaService.auth.deleteMany();
    await prismaService.forgotPasswordRequest.deleteMany();
    await prismaService.profilePicture.deleteMany();
    await prismaService.userRole.deleteMany();

    await prismaService.role.deleteMany();
    const roleMap = global.__ROLE_MAP__ as Map<RolesEnum, RoleModel>;
    const insertRoles = Array.from(roleMap.values()).map(RoleMapper.toEntity);
    await prismaService.role.createMany({
      data: insertRoles,
    });

    await prismaService.inventoriesRule.deleteMany();
    await prismaService.inventoryRule.deleteMany();
    await prismaService.productActionAssignment.deleteMany();
    await prismaService.actionableProduct.deleteMany();
    await prismaService.inventoryUsersPair.deleteMany();
    await prismaService.inventory.deleteMany();
    await prismaService.user.deleteMany();

    await prismaService.workplace.deleteMany();
    const workplaceMap = global.__WORKPLACE_MAP__ as Map<
      string,
      WorkplaceModel
    >;
    const insertWorkplaces = Array.from(workplaceMap.values()).map(
      WorkplaceMapper.toEntity,
    );
    await prismaService.workplace.createMany({
      data: insertWorkplaces,
    });

    await prismaService.productAction.deleteMany();
    const productActionMap = global.__PRODUCT_ACTION_MAP__ as Map<
      string,
      ProductActionModel
    >;
    const insertProductActions = Array.from(productActionMap.values()).map(
      ProductActionMapper.toEntity,
    );
    await prismaService.productAction.createMany({
      data: insertProductActions,
    });
  }
}
