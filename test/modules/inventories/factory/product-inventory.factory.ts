import { ProductActionEnum } from '../../../../src/modules/inventories/models/product-action.model';
import { ProductActionAssignmentModel } from '../../../../src/modules/inventories/models/product-action-assignment.model';
import { ActionableProductModel } from '../../../../src/modules/inventories/models/actionable-product.model';
import { TestUtils } from '../../../utils/test.utils';
import { ProductActionFactory } from './product-action.factory';
import { ProductInventoryActionFactory } from './product-inventory-action.factory';

export class ProductInventoryFactory {
  constructor() {}

  static productBase(): ActionableProductModel {
    const productInventory = new ActionableProductModel(
      TestUtils.generateReference(),
      [],
    );

    return productInventory;
  }

  static fromActions(actionsEnum: ProductActionEnum[]): ActionableProductModel {
    const actions: ProductActionAssignmentModel[] = actionsEnum.map(
      (actionEnum) => {
        const actionModel =
          ProductActionFactory.getProductActionModel(actionEnum);
        return ProductInventoryActionFactory.fromAction(actionModel);
      },
    );

    const productInventory = new ActionableProductModel(
      TestUtils.generateReference(),
      actions,
    );

    return productInventory;
  }
}
