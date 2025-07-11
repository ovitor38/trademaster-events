import { PrismaClient } from '@prisma/client';

export async function seedUserPairs(prisma: PrismaClient, logger = console) {
  const operationalOne = await prisma.user.findUnique({
    where: { email: 'operational1@orit.com.br' },
  });
  const operationalTwo = await prisma.user.findUnique({
    where: { email: 'operational2@orit.com.br' },
  });
  const operationalThree = await prisma.user.findUnique({
    where: { email: 'operational3@orit.com.br' },
  });
  const operationalFour = await prisma.user.findUnique({
    where: { email: 'operational4@orit.com.br' },
  });
  const userPairs = [
    {
      id: '01JSYJ88GWMBPG4A1AVR6Z0P99',
      leader_id: operationalOne!.id,
      support_id: operationalTwo!.id,
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
    },
    {
      id: '01JSYJ8EKDREMV98HPR19M76VH',
      leader_id: operationalThree!.id,
      support_id: operationalFour!.id,
      inventory_id: '01JSYKCJX1Z9M8FZTSN6BH9TDK',
    },
  ];

  for (const pair of userPairs) {
    await prisma.inventoryUsersPair.upsert({
      where: { id: pair.id },
      update: pair,
      create: pair,
    });
  }

  logger.log(`Seeding table 'inventory_users_pairs' completed.`);
}
