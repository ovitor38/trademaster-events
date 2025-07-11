import { ConfigService } from '@nestjs/config';
import { ulid } from 'ulid';
import * as mime from 'mime-types';
import * as path from 'path';
import { Logger } from '@nestjs/common';

export class ProfilePictureModel {
  readonly id: string;
  fileName: string;
  filePath: string;
  private _fileFolder?: string;
  createdAt?: Date;
  updatedAt?: Date;

  private static configService: ConfigService;
  private static UPLOAD_DIR: string;

  private readonly logger = new Logger(ProfilePictureModel.name);

  constructor(
    fileName?: string | null,
    filePath?: string | null,
    id?: string | null,
    createdAt?: Date | null,
    updatedAt?: Date | null,
  ) {
    this.id = id ?? ulid();
    this.filePath = filePath;
    this.fileName = fileName ?? ulid();
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  buildFileAndFolder(
    mimetype: string,
    userId: string,
  ): [folderPath: string, filePath: string] {
    const extension = mime.extension(mimetype);
    const picture = `${this.fileName}.${extension}`;
    const userFolder = path.join('users', userId);

    const fileFolder = path.join(
      ProfilePictureModel.UPLOAD_DIR,
      userFolder,
      'pictures',
    );
    const filePath = path.join(fileFolder, picture);

    this._fileFolder = fileFolder;
    this.filePath = filePath;

    return [fileFolder, filePath];
  }

  get fileFolder(): string {
    if (this._fileFolder) {
      return this._fileFolder;
    }

    if (!this.filePath) {
      this.logger.error(
        `Unable to get folder path for pfp id=${this.id}. File path and file folder are not set`,
      );
      return null;
    }

    const folderPath = path.dirname(this.filePath);
    this._fileFolder = folderPath;

    return folderPath;
  }

  static configure(configService: ConfigService) {
    this.configService = configService;

    this.UPLOAD_DIR = this.configService.getOrThrow<string>('UPLOAD_DIR');
  }
}
