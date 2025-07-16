export class HttpRequestsLoggingEntity {
  id: string;
  ip: string;
  method: string;
  path: string;
  url: string;
  params: string;
  body: string;
  authorization: string;
  user_id: string;

  constructor(
    id: string,
    ip: string,
    method: string,
    path: string,
    url: string,
    params: string,
    body: string,
    authorization: string,
    user_id: string,
  ) {
    this.id = id;
    this.ip = ip;
    this.method = method;
    this.path = path;
    this.url = url;
    this.params = params;
    this.body = body;
    this.authorization = authorization;
    this.user_id = user_id;
  }
}
