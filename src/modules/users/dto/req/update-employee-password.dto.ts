import { IsNotEmpty, IsString, Length } from 'class-validator';

export class UpdateEmployeePasswordDto {
  @IsNotEmpty()
  @IsString()
  @Length(8, 64)
  newPassword: string;

  @IsNotEmpty()
  @IsString()
  @Length(8, 64)
  confirmNewPassword: string;
}
