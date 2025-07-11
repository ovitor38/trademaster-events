import { Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as mime from 'mime-types';

export class FileManager {
  private static readonly logger = new Logger(FileManager.name);

  static write(fileFolder: string, filePath: string, buffer: Buffer) {
    try {
      if (!fs.existsSync(fileFolder)) {
        fs.mkdirSync(fileFolder, { recursive: true });
      }

      fs.writeFileSync(filePath, buffer);
    } catch (error) {
      this.logger.error(`Error writing file at ${filePath}`);
      this.logger.error(error);
    }
  }

  static delete(filePath: string) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (error) {
      this.logger.error(`Error deleting file at ${filePath}`);
      this.logger.error(error);
    }
  }

  static buildReadStream(
    filePath: string,
  ): [mimetype: string, fileStream: fs.ReadStream] {
    const fileStream = fs.createReadStream(filePath);

    const extension = filePath.split('.').pop();

    const mimetype = mime.lookup(extension) || 'application/octet-stream';

    return [mimetype, fileStream];
  }
}
