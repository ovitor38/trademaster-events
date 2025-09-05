import { Inject, Injectable } from '@nestjs/common';
import { CreateOrderReqDto } from './dto/req/order.dto';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class OrdersService {
  constructor(@Inject('RABBITMQ_SERVICE') private client: ClientProxy) {}

  async createOrder(createOrderReqDto: CreateOrderReqDto) {
    this.client.emit('order-placed', createOrderReqDto);
    return { message: 'Pedido processado com sucesso!' };
  }
}
