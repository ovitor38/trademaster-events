import { HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AppHttpException } from './generic-exception';

export class PrismaErrorHandler {
  static handlePrismaError(exception: Prisma.PrismaClientKnownRequestError): {
    status: number;
    message: string;
  } {
    switch (exception.code) {
      case 'P2002':
        throw new AppHttpException({
          message: `Duplicate entry for ${exception.meta?.target}`,
          status: HttpStatus.BAD_REQUEST,
        });

      case 'P2018':
        throw new AppHttpException({
          message: 'Record not found.',
          status: HttpStatus.NOT_FOUND,
        });

      case 'P2025':
        throw new AppHttpException({
          message: exception.meta?.cause as string,
          status: HttpStatus.NOT_FOUND,
        });
      default:
        throw new AppHttpException({
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: exception.meta?.message as string,
        });
    }
  }
}
