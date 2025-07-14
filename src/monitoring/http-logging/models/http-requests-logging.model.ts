import { ulid } from 'ulid';
import { HttpRequestsLoggingEntity as HttpRequestLogEntity } from '../entities/http-requests-logging.entity';
import { UserModel } from 'src/modules/users/models/user.model';

export class HttpRequestLoggingModel {
  id: string;
  ip: string;
  method: string;
  path: string;
  url: string;
  body?: string;
  authorization: string;
  user?: UserModel;

  constructor(
    ip: string,
    method: string,
    path: string,
    url: string,
    body: string,
    authorization: string,
    user: UserModel,
    id?: string,
  ) {
    this.id = id ?? ulid();
    this.ip = ip;
    this.method = method;
    this.path = path;
    this.url = url;
    this.body = body;
    this.authorization = authorization;
    this.user = user;
  }

  toEntity(): HttpRequestLogEntity {
    return new HttpRequestLogEntity(
      this.id,
      this.ip,
      this.method,
      this.path,
      this.url,
      this.body,
      this.authorization,
      this.user?.id ?? null,
    );
  }
}
