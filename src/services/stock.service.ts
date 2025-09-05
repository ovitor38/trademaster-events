import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class StockService {
  constructor(@Inject('RABBITMQ_SERVICE') private client: ClientProxy) {}

  async updateStock(stockData: any) {
    this.client.emit('stock_updated', stockData);
    return { message: 'Atualização de estoque enviada para processamento!' };
  }
}
