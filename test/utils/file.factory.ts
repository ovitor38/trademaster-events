import { promises as fs } from 'fs';
import * as path from 'path';
import { ulid } from 'ulid';
import { DotenvConfig } from '../../src/utils/dotenv.config';

export class FileFactory {
  static allowedExtensions = ['txt', 'jpg', 'png'];

  static getUploadFactoryDir(): string {
    const uploadDir = DotenvConfig.getOrThrow('UPLOAD_DIR');
    const factoryDir = path.join(uploadDir, 'factory');

    return factoryDir;
  }

  static async generateFile(
    extension: string,
    sizeInMB: number = 1,
  ): Promise<[string, Buffer]> {
    if (!this.allowedExtensions.includes(extension)) {
      throw new Error(
        `Unsupported file extension: ${extension}. Allowed extensions are: ${this.allowedExtensions.join(
          ', ',
        )}`,
      );
    }

    const uploadFactoryDir = this.getUploadFactoryDir();
    const existsFactoryDir = await fs
      .access(uploadFactoryDir)
      .then(() => true)
      .catch(() => false);

    if (!existsFactoryDir) {
      await fs.mkdir(uploadFactoryDir, { recursive: true });
    }

    if (extension === 'txt') {
      return this.generateTextFile(uploadFactoryDir, extension, sizeInMB);
    } else if (['jpg', 'png'].includes(extension)) {
      return this.generateImageFile(uploadFactoryDir, extension, sizeInMB);
    }

    throw new Error(`Unhandled file extension: ${extension}`);
  }

  private static async generateTextFile(
    uploadFactoryDir: string,
    extension: string,
    sizeInMB: number,
  ): Promise<[string, Buffer]> {
    const content = ulid();
    const repetitions = Math.ceil(
      (sizeInMB * 1024 * 1024) / Buffer.byteLength(content),
    );

    const fileContent = new Array(repetitions).fill(content).join('');
    const fileName = `${ulid()}.${extension}`;
    const filePath = path.join(uploadFactoryDir, fileName);

    await fs.writeFile(filePath, fileContent);
    const fileBuffer = Buffer.from(fileContent);

    return [filePath, fileBuffer];
  }

  private static async generateImageFile(
    uploadFactoryDir: string,
    extension: string,
    sizeInMB: number,
  ): Promise<[string, Buffer]> {
    const baseImagePath = path.join(__dirname, 'picsum-200x200.jpg');
    const baseImageBuffer = await fs.readFile(baseImagePath);

    const baseImageSize = baseImageBuffer.length;
    const targetSize = sizeInMB * 1024 * 1024; // Convert MB to bytes
    const repetitions = Math.ceil(targetSize / baseImageSize);

    const concatenatedBuffer = Buffer.concat(
      new Array(repetitions).fill(baseImageBuffer),
    );

    const fileBuffer = concatenatedBuffer.subarray(0, targetSize);

    const fileName = `${ulid()}.${extension}`;
    const filePath = path.join(uploadFactoryDir, fileName);

    await fs.writeFile(filePath, fileBuffer);

    return [filePath, fileBuffer];
  }
}
