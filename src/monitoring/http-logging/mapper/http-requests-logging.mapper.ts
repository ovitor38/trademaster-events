import { UserModel } from 'src/modules/users/models/user.model';
import { HttpRequestsLoggingEntity } from '../entities/http-requests-logging.entity';
import { HttpRequestLoggingModel } from '../models/http-requests-logging.model';

export class HttpRequestsLoggingMapper {
  static toEntity(model: HttpRequestLoggingModel): HttpRequestsLoggingEntity {
    return new HttpRequestsLoggingEntity(
      model.id,
      model.ip,
      model.method,
      model.path,
      model.url,
      model.params,
      model.body,
      model.authorization,
      model.user?.id ?? null,
    );
  }

  static toModel(
    entity: HttpRequestsLoggingEntity,
    userModel: UserModel,
  ): HttpRequestLoggingModel {
    return new HttpRequestLoggingModel(
      entity.ip,
      entity.method,
      entity.path,
      entity.url,
      entity.params,
      entity.body,
      entity.authorization,
      userModel,
      entity.id,
    );
  }
}
