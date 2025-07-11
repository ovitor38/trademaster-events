import {
  InventoryModel,
  InventoryTypeEnum,
  InventoryStatusEnum,
} from '../../../../src/modules/inventories/models/inventory.model';
import { UserPairModel } from '../../../../src/modules/inventories/models/user-pair.model';
import { InventoryRuleModel } from '../../../../src/modules/inventories/models/inventory-rule.model';
import { ActionableProductModel } from '../../../../src/modules/inventories/models/actionable-product.model';
import { TestUtils } from '../../../utils/test.utils';
import { WorkplaceFactory } from '../../workplaces/factory/workplaces.factory';
import { Workplace } from '../../../../src/modules/users/dto/workplace.enum';

export class InventoriesFactory {
  constructor() {}

  static inventoryBase(): InventoryModel {
    const usersPairs: UserPairModel[] = [];
    const rules: InventoryRuleModel[] = [];
    const products: ActionableProductModel[] = [];

    const inventory = new InventoryModel(
      TestUtils.generateDate(),
      TestUtils.generateDate(),
      null,
      WorkplaceFactory.getWorkplaceModel(Workplace.LOJA_IBIRAPUERA),
      usersPairs,
      InventoryTypeEnum.SURPRISE,
      InventoryStatusEnum.SCHEDULED,
      rules,
      products,
      TestUtils.generateDate(),
      TestUtils.generateDate(),
    );

    return inventory;
  }

  static inventoryA(): InventoryModel {
    const usersPairs: UserPairModel[] = [];
    const rules: InventoryRuleModel[] = [];
    const products: ActionableProductModel[] = [];

    const inventory = new InventoryModel(
      TestUtils.generateDate(),
      TestUtils.generateDate(),
      null,
      WorkplaceFactory.getWorkplaceModel(Workplace.LOJA_IBIRAPUERA),
      usersPairs,
      InventoryTypeEnum.STANDARD,
      InventoryStatusEnum.FINISHED,
      rules,
      products,
      TestUtils.generateDate(),
      TestUtils.generateDate(),
    );

    return inventory;
  }
}
