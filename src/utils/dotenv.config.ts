import { configDotenv } from 'dotenv';
import * as path from 'path';

export class DotenvConfig {
  static {
    configDotenv({
      path: path.join(process.cwd(), '.env'),
    });
  }

  static getOrThrow(envVariable: string) {
    if (!process.env[envVariable]) {
      throw new Error(`Environment variable ${envVariable} is missing`);
    }

    return process.env[envVariable];
  }

  static setEnvVariable(envVariable: string, value: string) {
    process.env[envVariable] = value;
  }
}
