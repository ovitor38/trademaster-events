import { ulid } from 'ulid';

export enum RolesEnum {
  ADMINISTRATOR = 'ADMINISTRATOR',
  OPERATIONAL = 'OPERATIONAL',
}

export class RoleModel {
  id: string;
  name: string;
  enumValue: RolesEnum;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    name: string,
    enumValue: RolesEnum,
    createdAt: Date,
    updatedAt: Date,
    id?: string,
  ) {
    this.id = id ?? ulid();
    this.name = name;
    this.enumValue = enumValue;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
