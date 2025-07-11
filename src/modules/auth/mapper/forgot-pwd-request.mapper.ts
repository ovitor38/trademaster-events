import { ForgotPasswordRequestEntity } from '../entities/forgot-pwd-request.entity';
import { ForgotPasswordRequestModel } from '../models/forgot-pwd-request.model';

export class ForgotPasswordRequestMapper {
  static toEntity(
    model: ForgotPasswordRequestModel,
    userId: string,
  ): ForgotPasswordRequestEntity {
    return new ForgotPasswordRequestEntity(
      model.id,
      model.token,
      model.isUsed,
      model.expiresAt,
      userId,
      model.createdAt,
      model.updatedAt,
    );
  }

  static toModel(
    entity: ForgotPasswordRequestEntity,
  ): ForgotPasswordRequestModel {
    return new ForgotPasswordRequestModel(
      entity.token,
      entity.is_used,
      entity.expires_at,
      entity.created_at,
      entity.updated_at,
      entity.id,
      entity.user_id,
    );
  }
}
