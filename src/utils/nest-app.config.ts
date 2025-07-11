import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestApplication } from '@nestjs/core';
import { GlobalExceptionHandler } from '../exceptions/abstract/global-exception-handler.filter';
import { AllExceptionsFilter } from 'src/errors/error.handler';

export function nestAppConfig(app: NestApplication) {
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
