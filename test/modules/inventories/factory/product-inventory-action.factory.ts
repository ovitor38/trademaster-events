import { ProductActionModel } from '../../../../src/modules/inventories/models/product-action.model';
import { ProductActionAssignmentModel } from '../../../../src/modules/inventories/models/product-action-assignment.model';

export class ProductInventoryActionFactory {
  constructor() {}

  static fromAction(action: ProductActionModel): ProductActionAssignmentModel {
    return new ProductActionAssignmentModel(action);
  }
}
