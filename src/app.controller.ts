import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
  NotAcceptableException,
  Post,
  UseFilters,
} from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './decorators/public-route.decorator';
import { AppHttpException } from './errors/generic-exception';
import { AllExceptionsFilter } from './errors/error.handler';
import { BaseCustomException } from './exceptions/abstract/base-custom.exception';
import { AuthException } from './exceptions/implementation/auth.exception';
import { ResourceNotFoundException } from './exceptions/implementation/resource-not-found.exception';
import { ResourcesFields } from './exceptions/implementation/resource-field.exception.enum';
import { Resources } from './exceptions/implementation/resource.exception.enum';
import { AuthExceptionType } from './exceptions/implementation/auth.exception.enum';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Public()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('test-exception')
  @Public()
  async testException(): Promise<void> {
    throw new AuthException(AuthExceptionType.INSUFFICIENT_AUTHORIZATION);
  }
}
