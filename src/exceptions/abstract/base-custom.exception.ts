import { HttpException } from '@nestjs/common';
import { BaseExceptionRegistry } from './exception-registry';

export abstract class BaseCustomException extends HttpException {
  public extensions: Record<string, any>;

  constructor(
    exceptionType: string,
    registry: BaseExceptionRegistry<any>,
    args: any = {},
    extensions: Record<string, any> = null,
  ) {
    const { status, error, messageTemplate } =
      registry.getDetails(exceptionType);

    super(messageTemplate(args), status);

    this.name = error;
    this.extensions = extensions;
  }
}
