import { PrismaClient } from '@prisma/client';
import { ulid } from 'ulid';

type Logger = {
  log: (message: string) => void;
};

export async function seedProductActionAssignments(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<void> {
  const pictureRule = await prisma.productAction.findFirst({
    where: { enum_value: 'TAKE_PICTURE' },
  });

  const weighRule = await prisma.productAction.findFirst({
    where: { enum_value: 'WEIGH' },
  });

  const firstActionableProduct = await prisma.actionableProduct.findFirst({
    where: { reference: '0450248' },
  });

  const secondActionableProduct = await prisma.actionableProduct.findFirst({
    where: { reference: '0593556' },
  });
  const productActionAssignments = [
    {
      id: ulid(),
      actionable_product_id: firstActionableProduct?.id as string,
      action_id: pictureRule!.id,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: ulid(),
      actionable_product_id: firstActionableProduct?.id as string,
      action_id: weighRule!.id,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: ulid(),
      actionable_product_id: secondActionableProduct?.id as string,
      action_id: weighRule?.id as string,
      created_at: new Date(),
      updated_at: new Date(),
    },
  ];

  for (const productActionAssignment of productActionAssignments) {
    const productActionAssignmentData =
      await prisma.productActionAssignment.findFirst({
        where: {
          actionable_product_id: productActionAssignment.actionable_product_id,
        },
      });

    if (!productActionAssignmentData) {
      await prisma.productActionAssignment.create({
        data: productActionAssignment,
      });
    } else {
      await prisma.productActionAssignment.update({
        where: { id: productActionAssignmentData.id },
        data: productActionAssignment,
      });
    }
  }

  logger.log(`Seeding table 'product_action_assignments' completed.`);
}
