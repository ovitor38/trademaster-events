import { promises as fs } from 'fs';
import * as path from 'path';
import axios from 'axios';
import { ulid } from 'ulid';
import { DotenvConfig } from '../../src/utils/dotenv.config';

export class PictureFactory {
  static getUploadFactoryDir(): string {
    const uploadDir = DotenvConfig.getOrThrow('UPLOAD_DIR');
    const factoryDir = path.join(uploadDir, 'factory');

    return factoryDir;
  }

  static async generatePicture(): Promise<[string, Buffer]> {
    try {
      const uploadFactoryDir = this.getUploadFactoryDir();
      const existsFactoryDir = await fs
        .access(uploadFactoryDir)
        .then(() => true)
        .catch(() => false);

      if (!existsFactoryDir) {
        await fs.mkdir(uploadFactoryDir, { recursive: true });
      }

      let fileContent: Buffer;

      try {
        const response = await axios.get('https://picsum.photos/200/200', {
          responseType: 'arraybuffer',
        });

        fileContent = Buffer.from(response.data);
      } catch (error) {
        const msg = 'Failed to fetch from Picsum, using local fallback.';
        console.warn(msg);
        this.logToFile(error, msg);

        const fallbackPath = path.join(__dirname, 'picsum-200x200.jpg');
        fileContent = await fs.readFile(fallbackPath);
      }

      const fileName = `${ulid()}.jpg`;
      const filePath = path.join(uploadFactoryDir, fileName);

      await fs.writeFile(filePath, fileContent);

      return [filePath, fileContent];
    } catch (error) {
      console.error('Error generating picture:', error);
      throw error;
    }
  }

  private static async logToFile(error: any, message: string): Promise<void> {
    const logsDir = path.join(process.cwd(), 'logs');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const logFileName = `${timestamp}-picture.factory.ts.json`;
    const logFilePath = path.join(logsDir, logFileName);

    const logContent = {
      timestamp: new Date().toISOString(),
      message,
      error: error.message,
      stack: error.stack,
    };

    try {
      await fs.mkdir(logsDir, { recursive: true });
      await fs.writeFile(logFilePath, JSON.stringify(logContent, null, 2));
    } catch (logError) {
      console.error('Failed to write error log:', logError);
    }
  }
}
