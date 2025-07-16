import { PrismaClient } from '@prisma/client';
import { Workplace } from '../../../src/modules/users/dto/workplace.enum';
import { ulid } from 'ulid';

type Logger = {
  log: (message: string) => void;
};

export async function seedWorkplaces(
  prisma: PrismaClient,
  logger: Logger = console,
) {
  const workplaces = [
    {
      id: ulid(),
      name: 'Escritório Paulista',
      key: Workplace.ESCRITORIO_PAULISTA,
      type: 'OFFICE',
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: ulid(),
      name: 'Loja Anália',
      key: Workplace.LOJA_ANALIA,
      type: 'STORE',
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: ulid(),
      name: 'Loja Ibirapuera',
      key: Workplace.LOJA_IBIRAPUERA,
      type: 'STORE',
      created_at: new Date(),
      updated_at: new Date(),
    },
  ];

  for (const workplace of workplaces) {
    await prisma.workplaces.upsert({
      where: { key: workplace.key },
      update: workplace,
      create: workplace,
    });
  }

  logger.log(`Seeding table 'workplaces' completed.`);
}
