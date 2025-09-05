import { PrismaClient } from '@prisma/client';

export async function mainSeed(prisma: PrismaClient) {
  console.log(`Seeding...`);
  const customer = {
    id: '01K4DFN7QA3JT2RGA203GKDNRE',
    name: 'Victor Oliveira',
    email: 'victor.oliveira@trademaster.com.br',
    phone: '1234567890',
    cpf: '12345678901',
    birthdate: new Date('1990-01-01'),
  };

  const product = {
    id: '01K4E0Z5XQ1Z6Z1G5Y8W4H7V9A',
    name: 'Sample Product',
    description: 'This is a sample product.',
    price: 50,
    stock: 100,
  };
  await prisma.customer.create({
    data: customer,
  });
  await prisma.product.create({
    data: product,
  });
}
