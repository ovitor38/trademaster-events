import { PrismaService } from '../../../db/prisma/prisma.service';
import { UserModel } from '../models/user.model';
import { UserMapper } from '../mapper/user.mapper';
import { Injectable } from '@nestjs/common';
import { UserRoleMapper } from '../mapper/user-role.mapper';

@Injectable()
export class UsersRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async save(model: UserModel): Promise<void>;
  async save(models: UserModel[]): Promise<void>;

  async save(modelUnitOrList: UserModel | UserModel[]): Promise<void> {
    if (!Array.isArray(modelUnitOrList)) {
      const entity = UserMapper.toEntity(modelUnitOrList);

      await this.prismaService.user.create({
        data: {
          id: entity.id,
          email: entity.email,
          password: entity.password,
          name: entity.name,
          position: entity.position,
          picture_url: entity.picture_url,
          phone: entity.phone,
          workplace: entity.workplace,
          cpf: entity.cpf,
          birthdate: entity.birthdate,
          notes: entity.notes,
        },
      });

      return;
    }

    const entities = modelUnitOrList.map((model) => UserMapper.toEntity(model));

    await this.prismaService.user.createMany({
      data: entities,
    });

    return;
  }

  async existsByEmail(email: string): Promise<boolean> {
    const user = await this.prismaService.user.findUnique({
      where: {
        email,
      },
    });

    return !!user;
  }

  async existsById(id: string): Promise<boolean> {
    const user = await this.prismaService.user.findUnique({
      where: {
        id,
      },
    });

    return !!user;
  }

  async findByEmail(email: string): Promise<UserModel | null> {
    const user = await this.prismaService.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return null;
    }

    const userRoles = await this.prismaService.userRole.findMany({
      where: {
        user_id: user.id,
      },
      include: {
        role: true,
      },
    });

    const userRoleModel = userRoles.map((userRole) =>
      UserRoleMapper.toModel(userRole, userRole.role),
    );

    const userModel = UserMapper.toModel(user);

    userModel.roles = userRoleModel;

    return userModel;
  }

  async findAll(): Promise<UserModel[]> {
    const users = await this.prismaService.user.findMany({
      include: {
        roles: {
          select: {
            id: true,
            role: {
              select: {
                id: true,
                name: true,
                enum_value: true,
                created_at: true,
                updated_at: true,
              },
            },
            assigned_at: true,
            created_at: true,
            updated_at: true,
          },
        },
      },
    });

    const usersModel = users.map((user) => {
      const userRoles = user.roles.map((role) =>
        // @ts-expect-error - user_id and role_id are not queried, and are not required in the mapper
        UserRoleMapper.toModel(role, role.role),
      );
      const userModel = UserMapper.toModel(user, userRoles);

      return userModel;
    });

    return usersModel;
  }

  async findById(id: string): Promise<UserModel | null> {
    const user = await this.prismaService.user.findUnique({
      where: {
        id,
      },
      include: {
        roles: {
          select: {
            id: true,
            role: {
              select: {
                id: true,
                name: true,
                enum_value: true,
                created_at: true,
                updated_at: true,
              },
            },
            assigned_at: true,
            created_at: true,
            updated_at: true,
          },
        },
      },
    });

    if (!user) {
      return null;
    }

    const userRoles = user.roles.map((role) =>
      // @ts-expect-error - user_id and role_id are not queried, and are not required in the mapper
      UserRoleMapper.toModel(role, role.role),
    );

    const userModel = UserMapper.toModel(user, userRoles);

    return userModel;
  }

  async updatePasswordById(userId: string, passwordHash: string) {
    await this.prismaService.user.update({
      where: {
        id: userId,
      },
      data: {
        password: passwordHash,
      },
    });
  }

  async updateById(userId: string, userModel: UserModel) {
    await this.prismaService.user.update({
      where: {
        id: userId,
      },
      data: {
        email: userModel.email,
        name: userModel.name,
        position: userModel.position,
        picture_url: userModel.pictureUrl,
        phone: userModel.phone,
        workplace: userModel.workplace,
        cpf: userModel.cpf,
        birthdate: userModel.birthdate,
        notes: userModel.notes,
      },
    });
  }

  async deleteById(id: string) {
    await this.prismaService.user.delete({
      where: {
        id,
      },
    });
  }

  async findByIdInWithMissing(
    userIdList: string[],
  ): Promise<[users: UserModel[], missing: string[]]> {
    const users = await this.prismaService.user.findMany({
      where: {
        id: {
          in: userIdList,
        },
      },
    });

    const userIds = new Set(users.map((user) => user.id));

    const nonExistentUsers = userIdList.filter(
      (userId) => !userIds.has(userId),
    );

    const usersModel = users.map((user) => UserMapper.toModel(user));

    return [usersModel, nonExistentUsers];
  }
}
