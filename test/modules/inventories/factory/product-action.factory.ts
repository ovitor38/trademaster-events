import {
  ProductActionEnum,
  ProductActionModel,
} from '../../../../src/modules/inventories/models/product-action.model';

export class ProductActionFactory {
  constructor() {}

  static getProductActionMap(): Map<string, ProductActionModel> {
    const productActionMap = global.__PRODUCT_ACTION_MAP__ as Map<
      ProductActionEnum,
      ProductActionModel
    >;

    if (!productActionMap) {
      throw new Error(
        'Product action map is not initialized. Check test app manager.',
      );
    }

    return productActionMap;
  }

  static getProductActionModel(productAction: string): ProductActionModel {
    const productActionMap = this.getProductActionMap();
    const productActionModel = productActionMap.get(productAction);

    if (!productActionModel) {
      throw new Error(`Product action ${productAction} not found in the map.`);
    }

    return productActionModel;
  }
}
