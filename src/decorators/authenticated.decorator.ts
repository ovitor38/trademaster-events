import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { AuthenticatedModel } from '../modules/auth/models/authenticated.model';

export const Authenticated = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<Request>();

    const authenticated = request['authenticated'] as AuthenticatedModel;
    delete request['authenticated'];

    return authenticated;
  },
);
