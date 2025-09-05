import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { StockService } from 'src/services/stock.service';
import { RabbitMQModule } from 'src/queues/rabbitmq.module';

@Module({
  imports: [RabbitMQModule],
  controllers: [OrdersController],
  providers: [OrdersService, StockService],
})
export class OrdersModule {}
