import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  isString,
  Length,
  Matches,
} from 'class-validator';

export class LoginEmployeeDto {
  @IsNotEmpty()
  @IsEmail()
  @Matches(/^[a-zA-Z0-9._%+-]+@orit\.com\.br$/, {
    message: 'email deve ser do domínio orit.com.br',
  })
  @Transform(({ value }) => (isString(value) ? value.toLowerCase() : value))
  email: string;

  @IsNotEmpty()
  @Length(8, 64)
  password: string;
}
