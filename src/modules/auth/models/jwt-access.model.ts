import { UserModel } from '../../../modules/users/models/user.model';
import { ulid } from 'ulid';

export class JwtAccess {
  jti: string;
  iss: string;
  sub: string;
  name: string;
  email: string;
  roles: object[];
  pictureUrl: string | null;
  iat?: number;
  exp?: number;

  constructor(
    iss: string,
    sub: string,
    name: string,
    email: string,
    roles: object[],
    pictureUrl: string | null,
    jti?: string,
    iat?: number,
    exp?: number,
  ) {
    this.jti = jti ?? ulid();
    this.iss = iss;
    this.sub = sub;
    this.name = name;
    this.email = email;
    this.roles = roles;
    this.pictureUrl = pictureUrl;
    this.iat = iat;
    this.exp = exp;
  }

  static fromUser(user: UserModel): JwtAccess {
    const jwt = new JwtAccess(
      'inventory-management-api',
      user.id,
      user.name,
      user.email,
      user.roles.map((r) => r.role),
      user.pictureUrl,
    );

    return jwt;
  }
}
