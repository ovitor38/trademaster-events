import { RoleEntity } from '../../../../src/modules/roles/entities/role.entity';
import { RoleMapper } from '../../../../src/modules/roles/mapper/role.mapper';
import {
  RoleModel,
  RolesEnum,
} from '../../../../src/modules/roles/models/role.model';

export class RoleFactory {
  constructor() {}

  static getRoleMap(): Map<RolesEnum, RoleModel> {
    const roleMap = global.__ROLE_MAP__ as Map<RolesEnum, RoleModel>;

    if (!roleMap) {
      throw new Error('Role map is not initialized. Check test app manager.');
    }

    return roleMap;
  }

  static getRoleModel(role: RolesEnum): RoleModel {
    const roleMap = this.getRoleMap();
    const roleModel = roleMap.get(role);

    if (!roleModel) {
      throw new Error(`Role ${role} not found in the map.`);
    }

    return roleModel;
  }

  static getRoleEntity(role: RolesEnum): RoleEntity {
    const roleModel = this.getRoleModel(role);

    return RoleMapper.toEntity(roleModel);
  }
}
