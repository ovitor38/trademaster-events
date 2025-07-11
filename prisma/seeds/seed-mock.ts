import { PrismaClient } from '@prisma/client';
import {
  seedRoles,
  seedUsers,
  seedInventories,
  seedUserPairs,
  seedProductsCount,
  seedProductCountActions,
  seedErpProducts,
  seedInventoriesRules,
  seedActionableProducts,
  seedProductActionAssignments,
} from './scripts';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding mock/test data...');

  await seedUsers(prisma);
  await seedInventories(prisma);
  await seedUserPairs(prisma);
  await seedProductsCount(prisma);
  await seedProductCountActions(prisma);
  await seedErpProducts(prisma);
  await seedInventoriesRules(prisma);
  await seedActionableProducts(prisma);
  await seedProductActionAssignments(prisma);
}

main()
  .then(async () => {
    console.log('Mock/test data seeding completed successfully!');
  })
  .catch(async (error) => {
    console.error('Error during mock/test data seeding:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit();
  });