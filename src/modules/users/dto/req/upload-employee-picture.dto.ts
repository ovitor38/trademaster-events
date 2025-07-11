import { UploadFileDataDto } from '../../../../utils/upload-file.req.dto';

export class UploadPictureValidation {
  static readonly ALLOWED_MIMETYPES: string[] = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/jfif',
  ];

  static readonly ALLOWED_MIME_TYPES_REGEX: RegExp = new RegExp(
    `^(${UploadPictureValidation.ALLOWED_MIMETYPES.join('|')})$`,
    'i',
  );

  static readonly INVALID_MIMETYPE_MESSAGE: string =
    'Formato de arquivo inválido. Envie um arquivo de tipos JPEG, JPG, PNG, GIF ou WEBP.';
}

export class UploadEmployeePictureDto extends UploadFileDataDto {}
