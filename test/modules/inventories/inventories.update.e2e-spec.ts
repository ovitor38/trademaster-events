import { INestApplication } from '@nestjs/common';
import { TestAppManager } from '../../config/test-app-manager.e2e-config';
import { AuthFactory } from '../auth/factory/auth-factory';
import { AuthenticatedModel } from '../../../src/modules/auth/models/authenticated.model';
import { UsersFactory } from '../users/factory/users.factory';
import * as request from 'supertest';
import { ProblemDetails } from '../../../src/exceptions/abstract/problem-details';
import { Resources } from '../../../src/exceptions/implementation/resource.exception.enum';
import { UpdateInventoryDto } from '../../../src/modules/inventories/dto/req/update-inventory.dto';
import { ulid } from 'ulid';
import { InventoriesFactory } from './factory/inventories.factory';
import { InventoriesRepository } from '../../../src/modules/inventories/repositories/inventories.repository';
import { UsersRepository } from '../../../src/modules/users/repository/users.repository';
import { ShowInventoryResDto } from '../../../src/modules/inventories/dto/res/show-inventory.dto';
import { TestUtils } from '../../utils/test.utils';
import { ProductActionFactory } from './factory/product-action.factory';
import { ProductActionEnum } from '../../../src/modules/inventories/models/product-action.model';
import { ActionableProductsRepository } from '../../../src/modules/inventories/repositories/actionable-products.repository';
import { ProductInventoryFactory } from './factory/product-inventory.factory';
import { UsersPairsFactory } from './factory/users-pairs.factory';
import { InventoryUsersPairsRepository } from '../../../src/modules/inventories/repositories/inventory-users-pairs.repository';

describe('Inventories Update (e2e)', () => {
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

  describe('/api/v1/inventories/:id (PATCH)', () => {
    it('throw inventory not found', async () => {
      const inventoryId = ulid();
      const updateDto: UpdateInventoryDto = { hasPictures: false };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventoryId}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { body } = response;
      const resDto: ProblemDetails = body;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(inventoryId);
      expect(resDto.detail).toContain(Resources.INVENTORY);
    });

    it('throw location not found', async () => {
      const inventory = InventoriesFactory.inventoryBase();
      await app.get(InventoriesRepository).save(inventory);

      const updateDto: UpdateInventoryDto = {
        locationId: ulid(),
        hasPictures: false,
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { body } = response;
      const resDto: ProblemDetails = body;

      expect(response.status).toBe(404);
      expect(resDto.detail).toContain(updateDto.locationId);
      expect(resDto.detail).toContain(Resources.WORKPLACE);
    });

    it('add users pairs', async () => {
      const inventory = InventoriesFactory.inventoryBase();
      await app.get(InventoriesRepository).save(inventory);
      const userA = await UsersFactory.userA();
      const userB = await UsersFactory.userB();
      await app.get(UsersRepository).save(userA);
      await app.get(UsersRepository).save(userB);

      const updateDto: UpdateInventoryDto = {
        usersPairs: [
          {
            leaderId: userA.id,
            supportId: userB.id,
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);
      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.usersPairs.length).toBe(1);
      const resDtoUserPair = resDto.usersPairs[0];
      expect(resDtoUserPair.leader.id).toBe(userA.id);
      expect(resDtoUserPair.leader.name).toBe(userA.name);
      expect(resDtoUserPair.support.id).toBe(userB.id);
      expect(resDtoUserPair.support.name).toBe(userB.name);
    });

    it('delete users pairs', async () => {
      const inventory = InventoriesFactory.inventoryBase();

      const userA = await UsersFactory.userA();
      const userB = await UsersFactory.userB();
      await app.get(UsersRepository).save(userA);
      await app.get(UsersRepository).save(userB);

      inventory.usersPairs = [UsersPairsFactory.fromUserPair([userA, userB])];
      await app.get(InventoriesRepository).save(inventory);
      await app
        .get(InventoryUsersPairsRepository)
        .save(inventory.usersPairs, inventory.id);

      const updateDto: UpdateInventoryDto = {
        usersPairs: [],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.usersPairs.length).toBe(0);
    });

    it('update users pairs', async () => {
      const inventory = InventoriesFactory.inventoryBase();

      const userA = await UsersFactory.userA();
      const userB = await UsersFactory.userB();
      const userC = await UsersFactory.userC();
      const userD = await UsersFactory.userD();
      await app.get(UsersRepository).save([userA, userB, userC, userD]);

      inventory.usersPairs = [UsersPairsFactory.fromUserPair([userA, userB])];
      await app.get(InventoriesRepository).save(inventory);
      await app
        .get(InventoryUsersPairsRepository)
        .save(inventory.usersPairs, inventory.id);

      const updateDto: UpdateInventoryDto = {
        usersPairs: [
          {
            leaderId: userC.id,
            supportId: userD.id,
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.usersPairs.length).toBe(1);

      const updatedUserPair = resDto.usersPairs[0];
      expect(updatedUserPair.leader.id).toBe(userC.id);
      expect(updatedUserPair.leader.name).toBe(userC.name);
      expect(updatedUserPair.support.id).toBe(userD.id);
      expect(updatedUserPair.support.name).toBe(userD.name);
    });

    it('add products', async () => {
      const inventory = InventoriesFactory.inventoryBase();
      await app.get(InventoriesRepository).save(inventory);

      const actionWeighId = ProductActionFactory.getProductActionModel(
        ProductActionEnum.WEIGH,
      ).id;
      const actionSendId = ProductActionFactory.getProductActionModel(
        ProductActionEnum.RELOCATE_TO_OFFICE,
      ).id;
      const updateDto: UpdateInventoryDto = {
        products: [
          {
            reference: TestUtils.generateReference(),
            actionsIds: [actionWeighId, actionSendId],
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;
      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.products.length).toBe(1);
      const resDtoProduct = resDto.products[0];
      expect(resDtoProduct.reference).toBe(updateDto!.products![0].reference);
      expect(resDtoProduct.actions.length).toBe(2);
      const resDtoProductActionA = resDtoProduct.actions[0];
      const resDtoProductActionB = resDtoProduct.actions[1];
      expect(resDtoProductActionA.id).toBe(
        updateDto!.products![0].actionsIds![0],
      );
      expect(resDtoProductActionB.id).toBe(
        updateDto!.products![0].actionsIds![1],
      );
    });

    it('delete products', async () => {
      const inventory = InventoriesFactory.inventoryBase();

      const productA = ProductInventoryFactory.fromActions([
        ProductActionEnum.WEIGH,
      ]);
      const productB = ProductInventoryFactory.fromActions([
        ProductActionEnum.RELOCATE_TO_OFFICE,
      ]);
      inventory.products.push(productA, productB);

      await app.get(InventoriesRepository).save(inventory);
      await app
        .get(ActionableProductsRepository)
        .save(inventory.products, inventory.id);

      const updateDto: UpdateInventoryDto = {
        products: [
          {
            reference: productA.reference,
            actionsIds: [
              ProductActionFactory.getProductActionModel(
                ProductActionEnum.WEIGH,
              ).id,
            ],
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;
      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.products.length).toBe(1);
    });

    it('update products', async () => {
      const inventory = InventoriesFactory.inventoryBase();

      const productA = ProductInventoryFactory.fromActions([
        ProductActionEnum.WEIGH,
      ]);
      const productB = ProductInventoryFactory.fromActions([
        ProductActionEnum.RELOCATE_TO_OFFICE,
      ]);
      inventory.products.push(productA, productB);

      await app.get(InventoriesRepository).save(inventory);
      await app
        .get(ActionableProductsRepository)
        .save(inventory.products, inventory.id);

      const newProductReference = TestUtils.generateReference();
      const actionWeighId = ProductActionFactory.getProductActionModel(
        ProductActionEnum.WEIGH,
      ).id;
      const actionPictureId = ProductActionFactory.getProductActionModel(
        ProductActionEnum.TAKE_PICTURE,
      ).id;

      const updateDto: UpdateInventoryDto = {
        products: [
          {
            reference: productA.reference,
            actionsIds: [actionWeighId],
          },
          {
            reference: newProductReference,
            actionsIds: [actionPictureId],
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.products.length).toBe(2);

      const updatedProductA = resDto.products.find(
        (p) => p.reference === productA.reference,
      );
      expect(updatedProductA).toBeDefined();
      expect(updatedProductA!.actions.length).toBe(1);
      expect(updatedProductA!.actions[0].id).toBe(actionWeighId);

      const addedProduct = resDto.products.find(
        (p) => p.reference === newProductReference,
      );
      expect(addedProduct).toBeDefined();
      expect(addedProduct!.actions.length).toBe(1);
      expect(addedProduct!.actions[0].id).toBe(actionPictureId);
    });

    it('add product actions', async () => {
      const inventory = InventoriesFactory.inventoryBase();

      const product = ProductInventoryFactory.fromActions([]);
      inventory.products.push(product);

      await app.get(InventoriesRepository).save(inventory);
      await app
        .get(ActionableProductsRepository)
        .save(inventory.products, inventory.id);

      const actionWeighId = ProductActionFactory.getProductActionModel(
        ProductActionEnum.WEIGH,
      ).id;

      const updateDto: UpdateInventoryDto = {
        products: [
          {
            reference: product.reference,
            actionsIds: [actionWeighId],
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.products.length).toBe(1);

      const updatedProduct = resDto.products[0];
      expect(updatedProduct.actions.length).toBe(1);
      expect(updatedProduct.actions[0].id).toBe(actionWeighId);
    });

    it('delete product actions', async () => {
      const inventory = InventoriesFactory.inventoryBase();

      const product = ProductInventoryFactory.fromActions([
        ProductActionEnum.WEIGH,
        ProductActionEnum.RELOCATE_TO_OFFICE,
      ]);
      inventory.products.push(product);

      await app.get(InventoriesRepository).save(inventory);
      await app
        .get(ActionableProductsRepository)
        .save(inventory.products, inventory.id);

      const updateDto: UpdateInventoryDto = {
        products: [
          {
            reference: product.reference,
            actionsIds: [],
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.products.length).toBe(1);

      const updatedProduct = resDto.products[0];
      expect(updatedProduct.actions.length).toBe(0);
    });

    it('update product actions', async () => {
      const inventory = InventoriesFactory.inventoryBase();

      const product = ProductInventoryFactory.fromActions([
        ProductActionEnum.WEIGH,
        ProductActionEnum.RELOCATE_TO_OFFICE,
      ]);
      inventory.products.push(product);

      await app.get(InventoriesRepository).save(inventory);
      await app
        .get(ActionableProductsRepository)
        .save(inventory.products, inventory.id);

      const actionPictureId = ProductActionFactory.getProductActionModel(
        ProductActionEnum.TAKE_PICTURE,
      ).id;
      const actionWeighId = ProductActionFactory.getProductActionModel(
        ProductActionEnum.WEIGH,
      ).id;

      const updateDto: UpdateInventoryDto = {
        products: [
          {
            reference: product.reference,
            actionsIds: [actionPictureId, actionWeighId],
          },
        ],
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/inventories/${inventory.id}`)
        .set('Authorization', `Bearer ${authenticated.tokenEncoded}`)
        .send(updateDto);

      const { status, body } = response;
      const resDto = body as ShowInventoryResDto;

      expect(status).toBe(200);
      expect(resDto.id).toBe(inventory.id);
      expect(resDto.products.length).toBe(1);

      const updatedProduct = resDto.products[0];
      expect(updatedProduct.actions.length).toBe(2);
      expect(updatedProduct.actions[0].id).toBe(actionPictureId);
      expect(updatedProduct.actions[1].id).toBe(actionWeighId);
    });
  });
});
