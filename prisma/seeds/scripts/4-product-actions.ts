import { PrismaClient } from '@prisma/client';
import { ulid } from 'ulid';
import { ProductActionEntity } from '../../../src/modules/inventories/entities/product-action.entity';
import { ProductActionEnum } from '../../../src/modules/inventories/models/product-action.model';

type Logger = {
  log: (message: string) => void;
};

export async function seedProductActions(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<Map<string, ProductActionEntity>> {
  const actions = [
    new ProductActionEntity(
      ulid(),
      'Pesar produto',
      ProductActionEnum.WEIGH,
      'Pesar peça',
      new Date(),
      new Date(),
    ),
    new ProductActionEntity(
      ulid(),
      'Tirar foto',
      ProductActionEnum.TAKE_PICTURE,
      'Tirar foto da peça',
      new Date(),
      new Date(),
    ),
    new ProductActionEntity(
      ulid(),
      'Enviar para o escritório',
      ProductActionEnum.RELOCATE_TO_OFFICE,
      'Enviar peça para o escritório',
      new Date(),
      new Date(),
    ),
    new ProductActionEntity(
      ulid(),
      'Contar quantidade',
      'COUNT_QUANTITY',
      'Contagem da quantidade do produto',
      new Date(),
      new Date(),
    ),
  ];

  const actionMap = new Map<string, ProductActionEntity>();

  for (const action of actions) {
    const insertedAction: ProductActionEntity =
      await prisma.productAction.upsert({
        where: { enum_value: action.enum_value },
        update: {
          name: action.name,
          description: action.description,
        },
        create: {
          id: action.id,
          name: action.name,
          enum_value: action.enum_value,
          description: action.description,
          created_at: action.created_at,
          updated_at: action.updated_at,
        },
      });

    actionMap.set(action.enum_value, insertedAction);
  }

  logger.log(`Seeding table 'product_actions' completed.`);
  return actionMap;
}
