import { PrismaClient } from '@prisma/client';
import { ulid } from 'ulid';

type Logger = {
  log: (message: string) => void;
};

export async function seedActionableProducts(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<void> {
  const actionableProducts = [
    {
      id: ulid(),
      reference: '0450248',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: ulid(),
      reference: '0593556',
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      created_at: new Date(),
      updated_at: new Date(),
    },
  ];

  for (const actionableProduct of actionableProducts) {
    const actionableProductData = await prisma.actionableProduct.findFirst({
      where: { reference: actionableProduct.reference },
    });

    if (!actionableProductData) {
      await prisma.actionableProduct.create({
        data: actionableProduct,
      });
    } else {
      await prisma.actionableProduct.update({
        where: { id: actionableProductData.id },
        data: {
          ...actionableProduct,
          updated_at: new Date(),
        },
      });
    }
  }

  logger.log(`Seeding table 'actionable_products' completed.`);
}
