import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class ForgotPasswordResetDto {
  @IsNotEmpty()
  @IsString()
  @Length(8, 64)
  @Matches(/^(?=.*[0-9])(?=.*[!@#$%^&*]).+$/, {
    message:
      'Senha deve conter, pelo menos, um caractere numérico e um caractere especial',
  })
  password: string;

  @IsNotEmpty()
  @IsString()
  @Length(8, 64)
  @Matches(/^(?=.*[0-9])(?=.*[!@#$%^&*]).+$/, {
    message:
      'Senha deve conter, pelo menos, um caractere numérico e um caractere especial',
  })
  passwordConfirmation: string;
}
