import * as path from 'path';
import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './db/prisma/prisma.module';
import { SentryModule } from '@sentry/nestjs/setup';
import { RabbitMQModule } from './queues/rabbitmq.module';
import { OrdersModule } from './modules/orders/orders.module';

@Module({
  imports: [
    SentryModule.forRoot(),
    ServeStaticModule.forRoot({
      rootPath: path.join(__dirname, '..', 'static', 'assets'),
      serveRoot: '/assets',
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    HttpModule,
    RabbitMQModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
