import { UserEntity } from '../entities/user.entity';
import { UserRoleModel } from '../models/user-role.model';
import { UserModel } from '../models/user.model';

export class UserMapper {
  static toEntity(model: UserModel): UserEntity {
    return new UserEntity(
      model.id,
      model.email,
      model.password,
      model.name,
      model.position,
      model.workplace,
      model.pictureUrl,
      model.phone,
      model.cpf,
      model.birthdate,
      model.notes,
      model.updatedAt,
      model.createdAt,
    );
  }

  static toModel(
    entity: UserEntity,
    userRoles: UserRoleModel[] = [],
  ): UserModel {
    return new UserModel(
      entity.email,
      entity.password,
      entity.name,
      entity.position,
      userRoles,
      null,
      entity.workplace,
      entity.picture_url,
      entity.cpf,
      entity.phone,
      entity.birthdate,
      entity.notes,
      entity.created_at,
      entity.updated_at,
      entity.id,
    );
  }
}
