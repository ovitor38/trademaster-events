import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../db/prisma/prisma.service';
import { UserRoleModel } from '../models/user-role.model';
import { UserRoleMapper } from '../mapper/user-role.mapper';

@Injectable()
export class UsersRolesRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async save(userId: string, userRoleModel: UserRoleModel) {
    await this.prismaService.userRole.create({
      data: {
        id: userRoleModel.id,
        user_id: userId,
        role_id: userRoleModel.role.id,
        assigned_at: userRoleModel.assignedAt,
        created_at: userRoleModel.createdAt,
        updated_at: userRoleModel.updatedAt,
      },
    });
  }

  async saveList(userId: string, userRoleList: UserRoleModel[]) {
    const entities = userRoleList.map((userRole) =>
      UserRoleMapper.toEntity(userId, userRole),
    );

    await this.prismaService.userRole.createMany({
      data: entities,
    });
  }

  async deleteByUserIdAndRoleIdList(userId: string, roleIdList: string[]) {
    await this.prismaService.userRole.deleteMany({
      where: {
        user_id: userId,
        role_id: {
          in: roleIdList,
        },
      },
    });
  }

  async deleteByUserId(id: string) {
    await this.prismaService.userRole.deleteMany({
      where: {
        user_id: id,
      },
    });
  }
}
