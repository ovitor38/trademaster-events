import { HttpStatus } from '@nestjs/common';
import { AxiosError } from 'axios';
import { AppHttpException } from './generic-exception';

export class AxiosErrorHandler {
  static handleAxiosError(exception: AxiosError): never {
    if (exception.response) {
      throw new AppHttpException({
        message:
          (exception.response.data as { message?: string })?.message ||
          'External service error',
        status: exception.response.status || HttpStatus.BAD_REQUEST,
      });
    } else if (exception.request) {
      throw new AppHttpException({
        message: 'No response received from external service',
        status: HttpStatus.GATEWAY_TIMEOUT,
      });
    } else {
      throw new AppHttpException({
        message: exception.message || 'Unexpected error with external service',
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      });
    }
  }
}
