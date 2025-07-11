import './instrument';

import * as fs from 'fs';
import { NestApplication, NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { nestAppConfig } from './utils/nest-app.config';
import { AppModule } from './app.module';

async function bootstrap() {
  const configService = new ConfigService();
  const NODE_ENV = configService.getOrThrow('NODE_ENV');
  const PORT = configService.getOrThrow('PORT');
  let app: NestApplication;

  if (NODE_ENV === 'production') {
    const httpsOptions = {
      key: fs.readFileSync(configService.getOrThrow('KEY_PATH')),
      cert: fs.readFileSync(configService.getOrThrow('CERT_PATH')),
    };

    app = nestAppConfig(
      await NestFactory.create(AppModule, {
        httpsOptions,
      }),
    );
  } else {
    app = nestAppConfig(await NestFactory.create(AppModule));
  }

  const config = new DocumentBuilder()
    .setTitle('Reserve Central Api')
    .setDescription('Reserve Central Api')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(PORT ?? 5958);

  console.log(`Server is running on port: ${process.env.PORT} 🚀`);
}
bootstrap();
