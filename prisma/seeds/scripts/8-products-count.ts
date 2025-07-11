import { PrismaClient } from '@prisma/client';

type Logger = {
  log: (message: string) => void;
};

export async function seedProductsCount(
  prisma: PrismaClient,
  logger: Logger = console,
) {
  const productsCount = [
    {
      id: '01JSYQZE0WEH76V75EWPG8XEFW',
      reference: '0450248',
      quantity: 1,
      is_valid_count: true,
      invalid_count_details: null,
      user_pair_id: '01JSYJ88GWMBPG4A1AVR6Z0P99',
      user_id: '01JSYHXX6N4F3VTXH195WT3FAC',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
      display_tray: '1017se',
    },
    {
      id: '01JSYRN12NS7KD3GCWDRQQKGAF',
      reference: '0593556',
      quantity: 1,
      is_valid_count: true,
      invalid_count_details: null,
      user_pair_id: '01JSYJ88GWMBPG4A1AVR6Z0P99',
      user_id: '01JSYHXX6N4F3VTXH195WT3FAC',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
      display_tray: '1017se',
    },
    {
      id: '01JSYWF8ZKAG4C86TPF5J5EX47',
      reference: '0593556',
      quantity: 1,
      is_valid_count: true,
      invalid_count_details: null,
      user_pair_id: '01JSYJ88GWMBPG4A1AVR6Z0P99',
      user_id: '01JSYHY95EBH7ZMWAY7NMXHEDE',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
      display_tray: '1017fv',
    },
    {
      id: '01JSYZBRHY0VZS9S5GTXDCDNG3',
      reference: '0205193',
      quantity: 1,
      is_valid_count: false,
      invalid_count_details: 'Contagem errada',
      user_pair_id: '01JSYJ88GWMBPG4A1AVR6Z0P99',
      user_id: '01JSYHY95EBH7ZMWAY7NMXHEDE',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
      display_tray: '1017fv',
    },
    {
      id: '01JT1G813EEZJRMFQRZFYH1MXH',
      reference: '0125351',
      quantity: 1,
      is_valid_count: true,
      invalid_count_details: null,
      user_pair_id: '01JSYJ8EKDREMV98HPR19M76VH',
      user_id: '01JSYHYP9SW3JNG64FEJ1KRK04',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
      display_tray: '1017fv',
    },
    {
      id: '01JT1G9CVNG2XY760MBRVG0EEX',
      reference: '0615051',
      quantity: 3,
      is_valid_count: true,
      invalid_count_details: null,
      user_pair_id: '01JSYJ8EKDREMV98HPR19M76VH',
      user_id: '01JSYHYP9SW3JNG64FEJ1KRK04',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
      display_tray: '1017fv',
    },
  ];

  for (const productCount of productsCount) {
    await prisma.inventoryProductCount.upsert({
      where: { id: productCount.id },
      update: productCount,
      create: productCount,
    });
  }

  logger.log(`Seeding table 'inventory_product_count' completed.`);
}
