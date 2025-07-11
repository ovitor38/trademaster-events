import * as fs from 'fs';
import * as mime from 'mime-types';
import { FileFactory } from './file.factory';

export class TestUtils {
  static generateCpf(): string {
    return Math.floor(Math.random() * 1e11)
      .toString()
      .padStart(11, '0');
  }

  static generatePhone(): string {
    const rawPhone = Math.floor(Math.random() * 1e8)
      .toString()
      .padStart(8, '0');

    const ddd: number = Math.floor(Math.random() * (99 - 11 + 1)) + 11;

    const phone = `${ddd}9${rawPhone}`;

    return phone;
  }

  static generateDate(): Date {
    const start = new Date(1950, 0, 1).getTime();
    const end = new Date().setHours(0, 0, 0, 0);

    const randomTimestamp = Math.floor(Math.random() * (end - start)) + start;

    const randomDate = new Date(randomTimestamp);

    return new Date(
      randomDate.getFullYear(),
      randomDate.getMonth(),
      randomDate.getDate(),
    );
  }

  static dateToString(date: Date | string): string {
    if (typeof date === 'string') {
      date = new Date(date);
    }

    return date.toISOString().split('T')[0];
  }

  static generateReference(): string {
    return Math.floor(Math.random() * 1e7)
      .toString()
      .padStart(7, '0');
  }

  static async generateFile(
    extension: string,
    size: number,
  ): Promise<Express.Multer.File> {
    const [filePath, fileBuffer] = await FileFactory.generateFile(
      extension,
      size,
    );
    const file: Express.Multer.File = {
      fieldname: 'file',
      originalname: `test.${extension}`,
      encoding: '7bit',
      mimetype: mime.lookup(extension) || 'application/octet-stream',
      size: fileBuffer.length,
      stream: fs.createReadStream(filePath),
      destination: '',
      filename: '',
      path: filePath,
      buffer: fileBuffer,
    };

    return file;
  }

  static writeFile(fileFolder: string, filePath: string, buffer: Buffer) {
    try {
      if (!fs.existsSync(fileFolder)) {
        fs.mkdirSync(fileFolder, { recursive: true });
      }

      fs.writeFileSync(filePath, buffer);
    } catch (error) {
      console.error(`Error writing file at ${filePath}`);
      console.error(error);
    }
  }

  static deleteFile(filePath: string) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (error) {
      console.error(`Error deleting file at ${filePath}`);
      console.error(error);
    }
  }
}
