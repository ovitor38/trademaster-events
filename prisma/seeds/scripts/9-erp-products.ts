import { PrismaClient } from '@prisma/client';
import { ulid } from 'ulid';
import * as fs from 'fs';
import * as path from 'path';

type Logger = {
  log: (message: string) => void;
};

export async function seedErpProducts(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<void> {
  const inputFilePath = path.join(__dirname, '../input/product-base-input.json');

  try {
    // Step 1: Fetch workplaces from the database
    const workplaces = await prisma.workplace.findMany({
      where: { type: 'STORE' }, // Fetch only workplaces of type 'STORE'
    });

    if (workplaces.length === 0) {
      throw new Error('No workplaces of type STORE found in the database.');
    }

    logger.log(`Fetched ${workplaces.length} workplaces from the database.`);

    // Step 2: Read the input JSON file
    const data = fs.readFileSync(inputFilePath, 'utf8');
    const products = JSON.parse(data);

    logger.log(`Preparing to process ${products.length} products...`);

    // Step 3: Process products
    const processedProducts = products.map((product: any) => {
      const workplace = getRandomWorkplace(workplaces);
      return {
        id: ulid(),
        reference: product.reference,
        stock: generateRandomStock(),
        title: product.title,
        description: product.description,
        store: workplace.name,
        workplace_id: workplace.id,
        replicated_at: product.replicated_at || new Date(),
        created_at: product.created_at || new Date(),
        updated_at: new Date(),
      };
    });

    await prisma.erpProduct.deleteMany();

    await prisma.erpProduct.createMany({
      data: processedProducts,
      skipDuplicates: true, // Avoid inserting duplicates
    });

    logger.log('Seeding ERP products completed successfully!');
  } catch (error) {
    logger.log(`Error seeding ERP products: ${error.message}`);
    throw error;
  }
}

// Helper function to generate a random stock value (1 is more common)
function generateRandomStock(): number {
  const random = Math.random();
  if (random < 0.6) return 1; // 60% chance for 1
  if (random < 0.9) return 2; // 30% chance for 2
  return 3; // 10% chance for 3
}

// Helper function to randomly select a workplace
function getRandomWorkplace(workplaces: { id: string; name: string }[]) {
  const index = Math.floor(Math.random() * workplaces.length);
  return workplaces[index];
}
