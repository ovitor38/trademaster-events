import { Module } from '@nestjs/common';
import {
  ClientsModule,
  Transport,
  ClientProxyFactory,
} from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RABBITMQ_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [
            process.env.RABBITMQ_URL || 'amqp://admin:password@localhost:5672',
          ],
          queue: 'ecommerce_queue',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  providers: [
    {
      provide: 'RABBITMQ_SERVICE',
      useFactory: () => {
        return ClientProxyFactory.create({
          transport: Transport.RMQ,
          options: {
            urls: [
              process.env.RABBITMQ_URL ||
                'amqp://admin:password@localhost:5672',
            ],
            queue: 'ecommerce_queue',
            queueOptions: {
              durable: true,
            },
          },
        });
      },
    },
  ],
  exports: ['RABBITMQ_SERVICE'],
})
export class RabbitMQModule {}
