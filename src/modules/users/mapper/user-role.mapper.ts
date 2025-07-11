import { RoleEntity } from '../../roles/entities/role.entity';
import { UserRoleEntity } from '../entities/user-role.entity';
import { UserRoleModel } from '../models/user-role.model';
import { UserModel } from '../models/user.model';
import { RoleMapper } from '../../roles/mapper/role.mapper';

export class UserRoleMapper {
  static toEntity(userId: string, userRoleModel: UserRoleModel): UserRoleEntity;
  static toEntity(
    userModel: UserModel,
    userRoleModel: UserRoleModel,
  ): UserRoleEntity;

  static toEntity(
    userOrId: UserModel | string,
    userRoleModel: UserRoleModel,
  ): UserRoleEntity {
    const userId = typeof userOrId === 'string' ? userOrId : userOrId.id;

    return new UserRoleEntity(
      userRoleModel.id,
      userId,
      userRoleModel.role.id,
      userRoleModel.assignedAt,
      userRoleModel.createdAt,
      userRoleModel.updatedAt,
    );
  }

  static toModel(
    userRoleEntity: UserRoleEntity,
    roleEntity: RoleEntity,
  ): UserRoleModel {
    return new UserRoleModel(
      RoleMapper.toModel(roleEntity),
      userRoleEntity.assigned_at,
      userRoleEntity.created_at,
      userRoleEntity.updated_at,
      userRoleEntity.id,
    );
  }
}
