import { UserModel } from '../../models/user.model';
import { Workplace } from '../workplace.enum';
import { EmployeeRoleDto } from '../employee-role.dto';
import { WorkplaceMapper } from '../../mapper/workplace.mapper';
import { UserPictureUrl } from '../../../../utils/user-picture-url';

export class CreateEmployeeResDto {
  id: string;
  name: string;
  email: string;
  pictureUrl: string;
  workplace: string;
  position: string;
  roles: EmployeeRoleDto[];
  phone: string;
  cpf: string;
  birthdate: Date;
  notes: string;

  constructor(user: UserModel, apiBaseUrl: string) {
    this.id = user.id;
    this.name = user.name;
    this.email = user.email;
    this.pictureUrl = user.pictureUrl
      ? UserPictureUrl.build(apiBaseUrl, user)
      : null;
    this.workplace = WorkplaceMapper.toName(
      Workplace[user.workplace as keyof typeof Workplace],
    );
    this.position = user.position;
    this.roles = user.roles.map(
      (r) =>
        new EmployeeRoleDto(
          r.id,
          r.role.id,
          r.role.name,
          r.role.enumValue,
          r.assignedAt,
        ),
    );
    this.phone = user.phone;
    this.cpf = user.cpf;
    this.birthdate = user.birthdate;
    this.notes = user.notes;
  }
}
