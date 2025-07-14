import { PrismaClient } from '@prisma/client';
import {
  seedRoles,
  seedWorkplaces,
} from './scripts';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding application pre-requisites...');

  await seedRoles(prisma);
  await seedWorkplaces(prisma);
}

main()
  .then(async () => {
    console.log('Application pre-requisites seeding completed successfully!');
  })
  .catch(async (error) => {
    console.error('Error during app pre-requisites seeding:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit();
  });