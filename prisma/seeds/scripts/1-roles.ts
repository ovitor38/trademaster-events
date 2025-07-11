import { PrismaClient } from '@prisma/client';
import { ulid } from 'ulid';
import { RolesEnum } from '../../../src/modules/roles/models/role.model';
import { RoleEntity } from '../../../src/modules/roles/entities/role.entity';

type Logger = {
  log: (message: string) => void;
};

export async function seedRoles(
  prisma: PrismaClient,
  logger: Logger = console,
): Promise<Map<string, RoleEntity>> {
  const roles = [
    new RoleEntity(
      ulid(),
      'Administrador',
      RolesEnum.ADMINISTRATOR,
      new Date(),
      new Date(),
    ),
    new RoleEntity(
      ulid(),
      'Operacional',
      RolesEnum.OPERATIONAL,
      new Date(),
      new Date(),
    ),
  ];

  const roleMap = new Map<string, RoleEntity>();

  for (const role of roles) {
    const insertedRole: RoleEntity = await prisma.role.upsert({
      where: { enum_value: role.enum_value },
      update: {
        name: role.name,
      },
      create: {
        id: role.id,
        name: role.name,
        enum_value: role.enum_value,
      },
    });

    roleMap.set(role.enum_value, insertedRole);
  }

  logger.log(`Seeding table 'roles' completed.`);
  return roleMap;
}
