import { PrismaClient } from '@prisma/client';
import { Workplace } from '../../../src/modules/users/dto/workplace.enum';

type Logger = {
  log: (message: string) => void;
};

export async function seedInventories(
  prisma: PrismaClient,
  logger: Logger = console,
) {
  const workplace = await prisma.workplace.findFirst({
    where: { enum_value: Workplace.ESCRITORIO_PAULISTA },
  });
  const inventories = [
    {
      id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
      start_at: new Date('2023-10-01T00:00:00Z'),
      expected_end_at: new Date('2023-10-02T00:00:00Z'),
      ended_at: null,
      type: 'STANDARD',
      status: 'IN_PROGRESS',
      notes: null,
      workplace_id: workplace!.id,
      created_at: new Date(),
      updated_at: new Date(),
    },
  ];

  for (const inventory of inventories) {
    await prisma.inventory.upsert({
      where: { id: inventory.id },
      create: inventory,
      update: inventory,
    });
  }

  logger.log(`Seeding table 'inventories' completed.`);
}
