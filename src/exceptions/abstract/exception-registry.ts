import { ExceptionDetails } from './i.exception-details';

export type ExceptionTypeEnum = string | number;

export abstract class BaseExceptionRegistry<T extends ExceptionTypeEnum> {
  protected abstract registry: Record<T, ExceptionDetails>;

  getDetails(exceptionType: T): ExceptionDetails {
    const details = this.registry[exceptionType];

    if (!details) {
      throw new Error(`Exception type ${exceptionType} is not registered`);
    }

    return details;
  }
}
