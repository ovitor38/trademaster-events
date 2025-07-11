import { ApiProperty } from '@nestjs/swagger';
import { UploadFileRequestDto } from '../../../../utils/upload-file.req.dto';

export class UpdateEmployeePictureApiBody extends UploadFileRequestDto {
  @ApiProperty({ type: 'string', format: 'binary', required: true })
  declare file: any;
}
