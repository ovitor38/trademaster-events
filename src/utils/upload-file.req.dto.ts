import { ApiProperty } from '@nestjs/swagger';
import { Readable } from 'stream';

export class UploadFileDataDto implements Express.Multer.File {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  stream: Readable;
  destination: string;
  filename: string;
  path: string;
  buffer: Buffer<ArrayBufferLike>;
}

export class UploadFileRequestDto {
  @ApiProperty({ type: 'string', format: 'binary', required: false })
  file?: any;
}
