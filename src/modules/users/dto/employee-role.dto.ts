export class EmployeeRoleDto {
  id: string;
  roleId: string;
  name: string;
  enumValue: string;
  assignedAt: Date;

  constructor(
    id: string,
    roleId: string,
    name: string,
    enumValue: string,
    assignedAt: Date,
  ) {
    this.id = id;
    this.roleId = roleId;
    this.name = name;
    this.enumValue = enumValue;
    this.assignedAt = assignedAt;
  }
}
