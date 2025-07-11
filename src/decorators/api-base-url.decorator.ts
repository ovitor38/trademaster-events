import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const BuildApiBaseUrl = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();

    const protocol = request.protocol;
    const host = request.get('host');

    const baseUrl = `${protocol}://${host}`;

    const apiBaseUrl = baseUrl + `/api/v1`;

    return apiBaseUrl;
  },
);
