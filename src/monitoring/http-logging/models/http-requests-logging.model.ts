import { ulid } from 'ulid';
import { UserModel } from 'src/modules/users/models/user.model';

export class HttpRequestLoggingModel {
  id: string;
  ip: string;
  method: string;
  path: string;
  url: string;
  params?: string;
  body?: string;
  authorization: string;
  user?: UserModel;

  constructor(
    ip: string,
    method: string,
    path: string,
    url: string,
    params: string,
    body: string,
    authorization: string,
    user: UserModel,
    id?: string,
  ) {
    this.id = id ?? ulid();
    this.ip = ip;
    this.method = method;
    this.path = path;
    this.params = params;
    this.url = url;
    this.body = body;
    this.authorization = authorization;
    this.user = user;
  }
}
