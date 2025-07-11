import { ulid } from 'ulid';
import { PrismaClient } from '@prisma/client';
import { InventoryRuleEntity } from '../../../src/modules/inventories/entities/inventory-rule.entity';

type Logger = {
  log: (message: string) => void;
};

export async function seedInventoryRules(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<Map<string, InventoryRuleEntity>> {
  const rules = [
    new InventoryRuleEntity(
      ulid(),
      'Tirar foto',
      'TAKE_PICTURE',
      new Date(),
      new Date(),
    ),
    new InventoryRuleEntity(
      ulid(),
      'Pesar peça',
      'WEIGH',
      new Date(),
      new Date(),
    ),
  ];

  const ruleMap = new Map<string, InventoryRuleEntity>();

  for (const rule of rules) {
    const insertedRule: InventoryRuleEntity = await prisma.inventoryRule.upsert({
      where: { enum_value: rule.enum_value },
      update: {
        name: rule.name,
      },
      create: {
        id: rule.id,
        name: rule.name,
        enum_value: rule.enum_value,
        created_at: rule.created_at,
        updated_at: rule.updated_at,
      },
    });

    ruleMap.set(rule.enum_value, insertedRule);
  }

  logger.log(`Seeding table 'inventory_rules' completed.`);
  return ruleMap;
}