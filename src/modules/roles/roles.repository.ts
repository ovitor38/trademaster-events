import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { RolesEnum } from './models/role.model';
import { RoleMapper } from './mapper/role.mapper';

@Injectable()
export class RolesRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll() {
    const roles = await this.prismaService.role.findMany();
    return roles.map(RoleMapper.toModel);
  }

  async findByEnumValue(enumValue: RolesEnum) {
    const role = await this.prismaService.role.findFirst({
      where: {
        enum_value: enumValue,
      },
    });

    if (!role) return null;

    return RoleMapper.toModel(role);
  }

  async findNonExistentInEnumValueList(enumValues: string[]) {
    const existingRoles = await this.prismaService.role.findMany({
      where: {
        enum_value: {
          in: enumValues,
        },
      },
      select: {
        enum_value: true,
      },
    });

    const existingEnumValues = new Set(
      existingRoles.map((role) => role.enum_value),
    );

    return enumValues.filter((enumValue) => !existingEnumValues.has(enumValue));
  }
}
