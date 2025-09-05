import './instrument';

import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { nestAppConfig } from './utils/nest-app.config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = nestAppConfig(await NestFactory.create(AppModule));

  const config = new DocumentBuilder()
    .setTitle('Reserve Central Api')
    .setDescription('Reserve Central Api')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  const port = process.env.PORT || '3010';
  await app.listen(port);

  console.log(`Server is running on port: ${port} 🚀`);
}
bootstrap();
