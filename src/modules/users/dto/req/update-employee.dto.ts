import { Transform } from 'class-transformer';
import {
  IsArray,
  IsDate,
  isDateString,
  IsEmail,
  IsEnum,
  IsNumberString,
  IsOptional,
  isString,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import { Workplace } from '../workplace.enum';

export class UpdateEmployeeDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  @IsEmail()
  @Matches(/^[a-zA-Z0-9._%+-]+@orit\.com\.br$/, {
    message: 'email deve ser do domínio orit.com.br',
  })
  @Transform(({ value }) => (isString(value) ? value.toLowerCase() : value))
  email?: string;

  @IsOptional()
  @IsArray()
  @IsString({
    each: true,
  })
  roles?: string[];

  @IsOptional()
  @IsString()
  @Length(11, 11)
  cpf?: string;

  @IsOptional()
  @IsString()
  @IsEnum(Workplace)
  workplace?: Workplace;

  @IsOptional()
  @IsString()
  position?: string;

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
}
