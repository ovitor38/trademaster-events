import { AuthModel } from '../../../modules/auth/models/auth.model';
import { UserRoleModel } from './user-role.model';
import { ulid } from 'ulid';

export class UserModel {
  readonly id: string;
  email: string;
  password: string;
  name: string;
  position: string;
  roles: UserRoleModel[];
  auth: AuthModel | null;
  workplace: string;
  pictureUrl: string | null;
  cpf?: string;
  phone?: string;
  birthdate?: Date;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(
    email: string,
    password: string,
    name: string,
    position: string,
    roles: UserRoleModel[],
    auth: AuthModel | null,
    workplace: string,
    pictureUrl: string | null,
    cpf?: string,
    phone?: string,
    birthdate?: Date,
    notes?: string,
    createdAt?: Date,
    updatedAt?: Date,
    id?: string,
  ) {
    this.id = id ?? ulid();
    this.email = email;
    this.password = password;
    this.name = name;
    this.position = position;
    this.roles = roles;
    this.auth = auth;
    this.workplace = workplace;
    this.pictureUrl = pictureUrl;
    this.cpf = cpf;
    this.phone = phone;
    this.birthdate = birthdate;
    this.notes = notes;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
