import { RolesEnum } from '../../../../src/modules/roles/models/role.model';
import { UserRoleModel } from '../../../../src/modules/users/models/user-role.model';
import { UserModel } from '../../../../src/modules/users/models/user.model';
import * as bcrypt from 'bcrypt';
import { RoleFactory } from '../../roles/factory/role.factory';
import { Workplace } from '../../../../src/modules/users/dto/workplace.enum';
import { TestUtils } from '../../../utils/test.utils';

export class UsersFactory {
  constructor() {}

  static async testUser(): Promise<UserModel> {
    const userRole = new UserRoleModel(
      RoleFactory.getRoleModel(RolesEnum.ADMINISTRATOR),
      new Date(),
    );

    const user = new UserModel(
      'test.user@trademaster.com.br',
      await bcrypt.hash('Test@123', 10),
      'Usuário teste',
      'Tecnologia',
      [userRole],
      null,
      Workplace.ESCRITORIO_PAULISTA,
      null,
      TestUtils.generateCpf(),
      TestUtils.generatePhone(),
      TestUtils.generateDate(),
      'Usuário para testes automatizados.',
    );

    return user;
  }

  static async userA(): Promise<UserModel> {
    const userRole = new UserRoleModel(
      RoleFactory.getRoleModel(RolesEnum.ADMINISTRATOR),
      new Date(),
    );

    const user = new UserModel(
      'poseidon@trademaster.com.br',
      await bcrypt.hash('Senha@01', 10),
      'Poseidon',
      'Operações',
      [userRole],
      null,
      Workplace.ESCRITORIO_OSCAR,
      null,
      TestUtils.generateCpf(),
      TestUtils.generatePhone(),
      TestUtils.generateDate(),
      'Sem observações',
    );

    return user;
  }

  static async userB(): Promise<UserModel> {
    const userRole = new UserRoleModel(
      RoleFactory.getRoleModel(RolesEnum.OPERATIONAL),
      new Date(),
    );

    const user = new UserModel(
      'artemis@trademaster.com.br',
      await bcrypt.hash('Senha@01', 10),
      'Artemis',
      'Operações',
      [userRole],
      null,
      Workplace.ESCRITORIO_OSCAR,
      null,
      TestUtils.generateCpf(),
      TestUtils.generatePhone(),
      TestUtils.generateDate(),
      'Sem observações',
    );

    return user;
  }

  static async userC(): Promise<UserModel> {
    const userRole = new UserRoleModel(
      RoleFactory.getRoleModel(RolesEnum.OPERATIONAL),
      new Date(),
    );

    const user = new UserModel(
      'hermes@trademaster.com.br',
      await bcrypt.hash('Senha@01', 10),
      'Hermes',
      'Operações',
      [userRole],
      null,
      Workplace.ESCRITORIO_PAULISTA,
      null,
      TestUtils.generateCpf(),
      TestUtils.generatePhone(),
      TestUtils.generateDate(),
      'Sem observações',
    );

    return user;
  }

  static async userD(): Promise<UserModel> {
    const userRole = new UserRoleModel(
      RoleFactory.getRoleModel(RolesEnum.OPERATIONAL),
      new Date(),
    );

    const user = new UserModel(
      'athena@trademaster.com.br',
      await bcrypt.hash('Senha@01', 10),
      'Athena',
      'Operações',
      [userRole],
      null,
      Workplace.ESCRITORIO_PAULISTA,
      null,
      TestUtils.generateCpf(),
      TestUtils.generatePhone(),
      TestUtils.generateDate(),
      'Sem observações',
    );

    return user;
  }
}
