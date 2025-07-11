import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import * as Sentry from '@sentry/nestjs';
import { BaseCustomException } from './base-custom.exception';
import { ProblemDetails } from './problem-details';
import { Response } from 'express';
import { SentryExceptionCaptured } from '@sentry/nestjs';

@Catch(BaseCustomException)
export class GlobalExceptionHandler implements ExceptionFilter {
  @SentryExceptionCaptured()
  catch(exception: BaseCustomException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const extensions = exception.extensions;

    const problemDetails = new ProblemDetails(
      status,
      exception.name,
      exception.message,
      response.req.url,
      'about:blank',
      extensions,
    );

    if (!extensions) {
      delete problemDetails.extensions;
    }

    Sentry.captureException(exception, {
      extra: {
        statusCode: status,
        url: response.req.url,
        method: response.req.method,
        headers: response.req.headers,
      },
    });

    response.status(status).json(problemDetails);
  }
}
