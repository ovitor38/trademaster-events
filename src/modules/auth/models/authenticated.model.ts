import { UserRoleModel } from '../../../modules/users/models/user-role.model';

export class AuthenticatedModel {
  id: string;
  tokenEncoded: string;
  email: string;
  roles: UserRoleModel[];

  constructor(
    id: string,
    tokenEncoded: string,
    email: string,
    roles: UserRoleModel[],
  ) {
    this.id = id;
    this.tokenEncoded = tokenEncoded;
    this.email = email;
    this.roles = roles;
  }
}
