import { PrismaClient } from '@prisma/client';
import { ProductActionEnum } from '../../../src/modules/inventories/models/product-action.model';

type Logger = {
  log: (message: string) => void;
};

export async function seedProductCountActions(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<void> {
  const relocateToOffice = await prisma.productAction.findFirst({
    where: { enum_value: ProductActionEnum.TAKE_PICTURE },
  });
  const weighAction = await prisma.productAction.findFirst({
    where: { enum_value: 'WEIGH' },
  });

  const productCountActions = [
    {
      id: '01JT0SAJHRMB1XCYHDQHFEYGWJ',
      value: 'ok',
      has_file: false,
      action_id: relocateToOffice!.id,
      product_count_id: '01JSYRN12NS7KD3GCWDRQQKGAF',
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: '01JSYRN12NS7KD3GCWDRQQKGAF',
      value: '10.5',
      has_file: false,
      action_id: weighAction!.id,
      product_count_id: '01JSYRN12NS7KD3GCWDRQQKGAF',
      created_at: new Date(),
      updated_at: new Date(),
    },
  ];

  for (const productCountAction of productCountActions) {
    await prisma.productCountAction.upsert({
      where: { id: productCountAction.id },
      update: productCountAction,
      create: {
        ...productCountAction,
        action_id: productCountAction.action_id,
      },
    });
  }

  logger.log(`Seeding table 'product_count_action' completed.`);
  return;
}
