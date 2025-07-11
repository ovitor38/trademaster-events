import { RoleModel } from '../../../modules/roles/models/role.model';
import { ulid } from 'ulid';

export class UserRoleModel {
  id: string;
  role: RoleModel;
  assignedAt: Date;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    role: RoleModel,
    assignedAt: Date,
    createdAt?: Date,
    updatedAt?: Date,
    id?: string,
  ) {
    this.id = id ?? ulid();
    this.role = role;
    this.assignedAt = assignedAt;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
