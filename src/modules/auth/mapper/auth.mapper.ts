import { UserModel } from 'src/modules/users/models/user.model';
import { AuthEntity } from '../entities/auth.entity';
import { AuthModel } from '../models/auth.model';

export class AuthMapper {
  static toModel(entity: AuthEntity, userModel: UserModel): AuthModel {
    return new AuthModel(
      entity.token,
      userModel,
      entity.expires_at,
      entity.created_at,
      entity.updated_at,
      entity.id,
    );
  }

  static toEntity(model: AuthModel): AuthModel {
    return new AuthEntity(
      model.id,
      model.token,
      model.expiresAt,
      model.userModel.id,
      model.createdAt,
      model.updatedAt,
    );
  }
}
