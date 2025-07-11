import { UserModel } from 'src/modules/users/models/user.model';
import { ulid } from 'ulid';

export class AuthModel {
  readonly id: string;
  token: string;
  expiresAt?: Date;
  userModel?: UserModel;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(
    token: string,
    userModel?: UserModel,
    expiresAt?: Date,
    createdAt?: Date,
    updatedAt?: Date,
    id?: string,
  ) {
    this.id = id ?? ulid();
    this.token = token;
    this.expiresAt = expiresAt;
    this.userModel = userModel;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
