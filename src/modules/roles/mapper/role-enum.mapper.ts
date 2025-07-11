import { RolesEnum } from '../models/role.model';

export class RoleEnumMapper {
  static toEnum(value: string): RolesEnum | null {
    const roleEnum = RolesEnum[value as keyof typeof RolesEnum];

    if (!roleEnum) return null;

    return roleEnum;
  }

  static toString(value: RolesEnum): string {
    return value.valueOf();
  }
}
