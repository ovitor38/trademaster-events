import { PrismaClient } from '@prisma/client';
import { ulid } from 'ulid';
import { UserEntity } from '../../../src/modules/users/entities/user.entity';
import { RolesEnum } from '../../../src/modules/roles/models/role.model';
import { Workplace } from '../../../src/modules/users/dto/workplace.enum';
import * as bcrypt from 'bcrypt';

export async function seedUsers(prisma: PrismaClient) {
  const roles = await prisma.role.findMany();

  const adminUser = new UserEntity(
    '01JSYHXCNZVNQJEVX1XX5EQWME',
    'admin@orit.com.br',
    await bcrypt.hash('Senha@01', 10),
    'Usuário - Administrador',
    'Operações',
    Workplace.ESCRITORIO_PAULISTA,
    // @ts-ignore Entity class is not expecting nullables
    null,
    null,
    null,
    null,
    null,
    new Date(),
    new Date(),
  );

  const operationalUserA = new UserEntity(
    '01JSYHXX6N4F3VTXH195WT3FAC',
    'operational1@orit.com.br',
    await bcrypt.hash('Senha@01', 10),
    'Usuário 1 - Operacional',
    'Operações',
    Workplace.ESCRITORIO_PAULISTA,
    // @ts-ignore Entity class is not expecting nullables
    null,
    null,
    null,
    null,
    null,
    new Date(),
    new Date(),
  );
  const operationalUserB = new UserEntity(
    '01JSYHY95EBH7ZMWAY7NMXHEDE',
    'operational2@orit.com.br',
    await bcrypt.hash('Senha@01', 10),
    'Usuário 2 - Operacional',
    'Operações',
    Workplace.LOJA_ANALIA,
    // @ts-ignore Entity class is not expecting nullables
    null,
    null,
    null,
    null,
    null,
    new Date(),
    new Date(),
  );
  const operationalUserC = new UserEntity(
    '01JSYHYP9SW3JNG64FEJ1KRK04',
    'operational3@orit.com.br',
    await bcrypt.hash('Senha@01', 10),
    'Usuário 3 - Operacional',
    'Operações',
    Workplace.LOJA_IBIRAPUERA,
    // @ts-ignore Entity class is not expecting nullables
    null,
    null,
    null,
    null,
    null,
    new Date(),
    new Date(),
  );
  const operationalUserD = new UserEntity(
    '01JSYHYZ66SQ36WQ1CCT42AA3S',
    'operational4@orit.com.br',
    await bcrypt.hash('Senha@01', 10),
    'Usuário 4 - Operacional',
    'Operações',
    Workplace.ESCRITORIO_PAULISTA,
    // @ts-ignore Entity class is not expecting nullables
    null,
    null,
    null,
    null,
    null,
    new Date(),
    new Date(),
  );

  // Insert admin user
  const persistedA = await prisma.user.upsert({
    where: { email: adminUser.email },
    update: {
      name: adminUser.name,
      position: adminUser.position,
      workplace: adminUser.workplace,
    },
    create: {
      id: adminUser.id,
      email: adminUser.email,
      password: adminUser.password,
      name: adminUser.name,
      position: adminUser.position,
      workplace: adminUser.workplace,
      created_at: adminUser.created_at,
      updated_at: adminUser.updated_at,
    },
  });

  const adminRole = roles.find(
    (role) => role.enum_value === RolesEnum.ADMINISTRATOR,
  );
  if (adminRole) {
    await prisma.userRole.upsert({
      where: {
        user_id_role_id: {
          user_id: persistedA.id,
          role_id: adminRole.id,
        },
      },
      update: {},
      create: {
        id: ulid(),
        user_id: persistedA.id,
        role_id: adminRole.id,
        assigned_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
  }

  // Insert operational user
  const persistedOperacionalA = await prisma.user.upsert({
    where: { email: operationalUserA.email },
    update: {
      name: operationalUserA.name,
      position: operationalUserA.position,
      workplace: operationalUserA.workplace,
    },
    create: {
      id: operationalUserA.id,
      email: operationalUserA.email,
      password: operationalUserA.password,
      name: operationalUserA.name,
      position: operationalUserA.position,
      workplace: operationalUserA.workplace,
      created_at: operationalUserA.created_at,
      updated_at: operationalUserA.updated_at,
    },
  });

  const persistedOperacionalB = await prisma.user.upsert({
    where: { email: operationalUserB.email },
    update: {
      name: operationalUserB.name,
      position: operationalUserB.position,
      workplace: operationalUserB.workplace,
    },
    create: {
      id: operationalUserB.id,
      email: operationalUserB.email,
      password: operationalUserB.password,
      name: operationalUserB.name,
      position: operationalUserB.position,
      workplace: operationalUserB.workplace,
      created_at: operationalUserB.created_at,
      updated_at: operationalUserB.updated_at,
    },
  });

  const persistedOperacionalC = await prisma.user.upsert({
    where: { email: operationalUserC.email },
    update: {
      name: operationalUserC.name,
      position: operationalUserC.position,
      workplace: operationalUserC.workplace,
    },
    create: {
      id: operationalUserC.id,
      email: operationalUserC.email,
      password: operationalUserC.password,
      name: operationalUserC.name,
      position: operationalUserC.position,
      workplace: operationalUserC.workplace,
      created_at: operationalUserC.created_at,
      updated_at: operationalUserC.updated_at,
    },
  });

  const persistedOperacionalD = await prisma.user.upsert({
    where: { email: operationalUserD.email },
    update: {
      name: operationalUserD.name,
      position: operationalUserD.position,
      workplace: operationalUserD.workplace,
    },
    create: {
      id: operationalUserD.id,
      email: operationalUserD.email,
      password: operationalUserD.password,
      name: operationalUserD.name,
      position: operationalUserD.position,
      workplace: operationalUserD.workplace,
      created_at: operationalUserD.created_at,
      updated_at: operationalUserD.updated_at,
    },
  });

  const operationalRole = roles.find(
    (role) => role.enum_value === RolesEnum.OPERATIONAL,
  );
  if (operationalRole) {
    await prisma.userRole.upsert({
      where: {
        user_id_role_id: {
          user_id: persistedOperacionalA.id,
          role_id: operationalRole.id,
        },
      },
      update: {},
      create: {
        id: ulid(),
        user_id: persistedOperacionalA.id,
        role_id: operationalRole.id,
        assigned_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      },
    });

    await prisma.userRole.upsert({
      where: {
        user_id_role_id: {
          user_id: persistedOperacionalB.id,
          role_id: operationalRole.id,
        },
      },
      update: {},
      create: {
        id: ulid(),
        user_id: persistedOperacionalB.id,
        role_id: operationalRole.id,
        assigned_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      },
    });

    await prisma.userRole.upsert({
      where: {
        user_id_role_id: {
          user_id: persistedOperacionalC.id,
          role_id: operationalRole.id,
        },
      },
      update: {},
      create: {
        id: ulid(),
        user_id: persistedOperacionalC.id,
        role_id: operationalRole.id,
        assigned_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      },
    });

    await prisma.userRole.upsert({
      where: {
        user_id_role_id: {
          user_id: persistedOperacionalD.id,
          role_id: operationalRole.id,
        },
      },
      update: {},
      create: {
        id: ulid(),
        user_id: persistedOperacionalD.id,
        role_id: operationalRole.id,
        assigned_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
  }

  console.log(`Seeding table 'users' completed.`);
}
