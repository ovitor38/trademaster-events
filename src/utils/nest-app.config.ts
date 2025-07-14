import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestApplication } from '@nestjs/core';
import { GlobalExceptionHandler } from '../exceptions/abstract/global-exception-handler.filter';
import { HttpLoggingInterceptor } from 'src/monitoring/http-logging/http-logging.interceptor';
import { HttpLoggingService } from 'src/monitoring/http-logging/http-logging.service';

export function nestAppConfig(app: NestApplication) {
  app.useGlobalInterceptors(
    new HttpLoggingInterceptor(app.get(HttpLoggingService)),
  );
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.enableCors();
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });
  app.useGlobalFilters(new GlobalExceptionHandler());

  return app;
}
