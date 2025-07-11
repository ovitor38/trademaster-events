import { RoleEntity } from '../entities/role.entity';
import { RoleModel } from '../models/role.model';
import { RoleEnumMapper } from './role-enum.mapper';

export class RoleMapper {
  static toEntity(model: RoleModel): RoleEntity {
    const entity = new RoleEntity(
      model.id,
      model.name,
      RoleEnumMapper.toString(model.enumValue),
      model.createdAt,
      model.updatedAt,
    );

    return entity;
  }

  static toModel(entity: RoleEntity): RoleModel {
    const model = new RoleModel(
      entity.name,
      RoleEnumMapper.toEnum(entity.enum_value),
      entity.created_at,
      entity.updated_at,
      entity.id,
    );

    return model;
  }
}
