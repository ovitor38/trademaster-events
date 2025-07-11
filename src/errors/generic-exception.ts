import { HttpException, HttpStatus } from '@nestjs/common';

export class AppHttpException extends HttpException {
  constructor(error: any) {
    // Verifica se o erro é um objeto com a propriedade 'message'
    const message =
      typeof error === 'string'
        ? error
        : error?.message || 'Internal server error';
    const status = error?.status || HttpStatus.INTERNAL_SERVER_ERROR;

    super(message, status);
  }
}
