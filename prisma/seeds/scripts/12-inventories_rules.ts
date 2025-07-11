import { PrismaClient } from '@prisma/client';
import { ulid } from 'ulid';

type Logger = {
  log: (message: string) => void;
};

export async function seedInventoriesRules(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<void> {
  const pictureRule = await prisma.inventoryRule.findFirst({
    where: { enum_value: 'TAKE_PICTURE' },
  });

  const weighRule = await prisma.inventoryRule.findFirst({
    where: { enum_value: 'WEIGH' },
  });
  const inventoriesRules = [
    {
      id: ulid(),
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      rule_id: pictureRule!.id,
    },
    {
      id: ulid(),
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      rule_id: weighRule!.id,
    },
  ];

  for (const inventoryRule of inventoriesRules) {
    if (inventoryRule.rule_id === pictureRule?.id) {
      const inventoryPictureRule = await prisma.inventoryRule.findFirst({
        where: { enum_value: 'PICTURES' },
      });
      if (!inventoryPictureRule) {
        await prisma.inventoriesRule.create({
          data: inventoryRule,
        });
      }
    }

    if (inventoryRule.rule_id === weighRule?.id) {
      const inventoryWeighRule = await prisma.inventoryRule.findFirst({
        where: { enum_value: 'WEIGH' },
      });
      if (!inventoryWeighRule) {
        await prisma.inventoriesRule.create({
          data: inventoryRule,
        });
      }
    }
  }

  logger.log(`Seeding table 'inventories_rules' completed.`);
}
