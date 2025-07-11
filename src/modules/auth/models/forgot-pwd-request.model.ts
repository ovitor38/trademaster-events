import { ulid } from 'ulid';
import { ConfigService } from '@nestjs/config';

export class ForgotPasswordRequestModel {
  readonly id: string;
  token: string;
  isUsed: boolean;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
  userId?: string;

  private static configService: ConfigService;
  private static REQ_EXPIRES_IN_MINUTES: number;

  constructor(
    token: string,
    isUsed: boolean,
    expiresAt: Date,
    createdAt: Date,
    updatedAt: Date,
    id?: string,
    userId?: string,
  ) {
    this.id = id ?? ulid();
    this.token = token;
    this.isUsed = isUsed;
    this.expiresAt = expiresAt;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.userId = userId;
  }

  isRequestExpired(): boolean {
    return new Date() > this.expiresAt;
  }

  isRequestUsed(): boolean {
    return this.isUsed;
  }

  get configExpiresInMinutes(): number {
    return ForgotPasswordRequestModel.REQ_EXPIRES_IN_MINUTES;
  }

  static configure(configService: ConfigService) {
    this.configService = configService;
    this.REQ_EXPIRES_IN_MINUTES = Number(
      this.configService.getOrThrow('FORGOT_PWD_REQ_EXPIRATION_IN_MINUTES'),
    );
  }

  static create(): ForgotPasswordRequestModel {
    const token = ulid();
    const expiresAt = new Date(
      Date.now() + this.REQ_EXPIRES_IN_MINUTES * 60 * 1000,
    );

    const forgotPwdRequest = new ForgotPasswordRequestModel(
      token,
      false,
      expiresAt,
      new Date(),
      new Date(),
    );

    return forgotPwdRequest;
  }
}
