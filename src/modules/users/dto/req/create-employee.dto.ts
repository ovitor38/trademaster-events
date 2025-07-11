import { Transform } from 'class-transformer';
import {
  IsDate,
  isDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  isString,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import { Workplace } from '../workplace.enum';
import { RolesEnum } from '../../../roles/models/role.model';
import { ApiHideProperty } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(120)
  name: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  @Matches(/^[a-zA-Z0-9._%+-]+@orit\.com\.br$/, {
    message: 'email deve ser do domínio orit.com.br',
  })
  @MaxLength(255)
  @Transform(({ value }) => (isString(value) ? value.toLowerCase() : value))
  email: string;

  @IsOptional()
  @IsString()
  @Length(11, 11)
  cpf: string;

  @IsNotEmpty()
  @Length(8, 64)
  @IsString()
  password: string;

  @IsNotEmpty()
  @IsString()
  @IsEnum(Workplace)
  workplace: Workplace;

  @IsNotEmpty()
  @IsString()
  position: string;

  @IsNotEmpty()
  @IsEnum(RolesEnum)
  roles: RolesEnum;

  @IsOptional()
  @IsNumberString()
  @MaxLength(24)
  phone?: string;

  @IsOptional()
  @IsDate()
  @Transform(({ value }) =>
    isDateString(value, { strict: true }) ? new Date(value) : value,
  )
  birthdate?: Date;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @Transform(({ value }) => value)
  @ApiHideProperty()
  file?: any;
}
