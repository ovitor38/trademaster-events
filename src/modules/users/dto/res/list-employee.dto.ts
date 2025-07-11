import { UserModel } from '../../models/user.model';
import { Workplace } from '../workplace.enum';
import { EmployeeRoleDto } from '../employee-role.dto';
import { WorkplaceMapper } from '../../mapper/workplace.mapper';
import { UserPictureUrl } from '../../../../utils/user-picture-url';

export class EmployeeInventoryStatsDto {
  inventoryParticipations: number;
  countedProducts: number;

  constructor(inventoryParticipations: number, countedProducts: number) {
    this.inventoryParticipations = inventoryParticipations;
    this.countedProducts = countedProducts;
  }
}

export class EmployeeStoreStatsDto {
  totalSales: number;
  totalPurchases: number;

  constructor(totalSales: number, totalPurchases: number) {
    this.totalSales = totalSales;
    this.totalPurchases = totalPurchases;
  }
}

export class EmployeeStatsDto {
  inventory: EmployeeInventoryStatsDto;
  store: EmployeeStoreStatsDto;

  constructor(
    inventory: EmployeeInventoryStatsDto,
    store: EmployeeStoreStatsDto,
  ) {
    this.inventory = inventory;
    this.store = store;
  }
}

export class ListEmployeeResDto {
  id: string;
  name: string;
  pictureUrl: string;
  email: string;
  birthdate: Date;
  workplace: string;
  position: string;
  roles: EmployeeRoleDto[];
  stats: EmployeeStatsDto;

  constructor(user: UserModel, apiBaseUrl: string) {
    this.id = user.id;
    this.name = user.name;
    this.pictureUrl = user.pictureUrl
      ? UserPictureUrl.build(apiBaseUrl, user)
      : null;
    this.email = user.email;
    this.birthdate = user.birthdate;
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
    // TODO: Add stats model and append it as optional to UserModel
    // TODO: Implement stats retrieval logic at service layer
    this.stats = new EmployeeStatsDto(
      new EmployeeInventoryStatsDto(0, 0),
      new EmployeeStoreStatsDto(0, 0),
    );
  }
}
