import { PrismaClient } from '@prisma/client';
import { seedUsers } from './scripts';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding mock/test data...');

  await seedUsers(prisma);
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
