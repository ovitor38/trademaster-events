import { forwardRef, Module, OnModuleInit } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtManagementService } from './jwt-management.service';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthRepository } from './repositories/auth.repository';
import { AuthGuard } from '../../guards/auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { MailerModule } from '../../services/mailer/mailer.module';
import { ForgotPasswordRequestRepository } from './repositories/forgot-pwd-request.repository';
import { ForgotPasswordRequestModel } from './models/forgot-pwd-request.model';

@Module({
  controllers: [AuthController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    AuthService,
    JwtManagementService,
    AuthRepository,
    ForgotPasswordRequestRepository,
  ],
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): JwtModuleOptions => ({
        global: true,
        secret: configService.getOrThrow('AUTH_JWT_SECRET'),
        signOptions: {},
      }),
    }),
    forwardRef(() => UsersModule),
    MailerModule,
  ],
  exports: [AuthService, JwtManagementService, AuthRepository],
})
export class AuthModule implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    ForgotPasswordRequestModel.configure(this.configService);
  }
}
