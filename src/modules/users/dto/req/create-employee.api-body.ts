import { UploadFileRequestDto } from '../../../../utils/upload-file.req.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Workplace } from '../workplace.enum';
import { RolesEnum } from '../../../roles/models/role.model';

export class CreateEmployeeApiBody extends UploadFileRequestDto {
  @ApiProperty({ type: 'string', format: 'binary', required: false })
  declare file?: any;

  @ApiProperty({ maxLength: 120 })
  name: string;

  @ApiProperty({
    maxLength: 255,
  })
  email: string;

  @ApiProperty({ maxLength: 11, minLength: 11, required: false })
  cpf?: string;

  @ApiProperty({ minLength: 8, maxLength: 64 })
  password: string;

  @ApiProperty({ enum: Workplace })
  workplace: string;

  @ApiProperty()
  position: string;

  @ApiProperty({ enum: RolesEnum })
  roles: string;

  @ApiProperty({ maxLength: 24, required: false })
  phone?: string;

  @ApiProperty({ type: Date, required: false })
  birthdate?: Date;

  @ApiProperty({ required: false })
  notes?: string;
}
