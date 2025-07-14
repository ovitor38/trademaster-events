import * as path from 'path';
import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './db/prisma/prisma.module';
import { HealthCheckModule } from './modules/health-check/health-check.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { RolesModule } from './modules/roles/roles.module';
import { SentryModule } from '@sentry/nestjs/setup';
import { HttpLoggingModule } from './monitoring/http-logging/http-logging.module';

@Module({
  imports: [
    SentryModule.forRoot(),
    ServeStaticModule.forRoot({
      rootPath: path.join(__dirname, '..', 'static', 'assets'),
      serveRoot: '/assets',
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    HealthCheckModule,
    HttpModule,
    UsersModule,
    AuthModule,
    RolesModule,
    HttpLoggingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
