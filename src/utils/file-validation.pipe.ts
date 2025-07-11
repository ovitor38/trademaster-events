import { Injectable, PipeTransform } from '@nestjs/common';
import { ParseFilePipeBuilder } from '@nestjs/common/pipes';
import { UploadPictureValidation } from '../modules/users/dto/req/upload-employee-picture.dto';

@Injectable()
export class FileValidationPipe implements PipeTransform {
  private readonly fileIsRequired: boolean;

  constructor(fileIsRequired: boolean = true) {
    this.fileIsRequired = fileIsRequired;
  }

  transform(value: any) {
    return new ParseFilePipeBuilder()
      .addFileTypeValidator({
        fileType: UploadPictureValidation.ALLOWED_MIME_TYPES_REGEX,
      })
      .build({
        fileIsRequired: this.fileIsRequired,
      })
      .transform(value);
  }
}
