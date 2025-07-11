import { Injectable } from '@nestjs/common';
import { HttpLoggingRepository } from './http-logging.repository';
import { Request } from 'express';
import { HttpRequestLogging } from './models/http-requests-logging.model';
import { AuthService } from 'src/modules/auth/auth.service';

@Injectable()
export class HttpLoggingService {
  private readonly excludedHttpMethods: Set<string> = new Set([
    'GET',
    'HEAD',
    'OPTIONS',
    'TRACE',
  ]);
  private readonly sensitiveRequests: Set<string> = new Set([
    'POST' + '/api/v1/users',
    'PATCH' + '/api/v1/users/reset-password',
  ]);
  private readonly sensitiveProperties: Set<string> = new Set([
    'password',
    'newPassword',
    'newPasswordConfirmation',
    'currentPassword',
  ]);

  constructor(
    private readonly authService: AuthService,
    private readonly httpLoggingRepository: HttpLoggingRepository,
  ) {}

  async save(request: Request) {
    const authorization = this.extractAuthorization(request);

    if (!authorization) {
      return;
    }

    const requestData = this.extractRequestData(request);

    if (this.excludedHttpMethods.has(requestData.method)) {
      return;
    }

    const req = `${requestData.method}${requestData.path}`;

    if (this.sensitiveRequests.has(req)) {
      requestData.body = this.hideSensitiveData(requestData.body);
    }

    const user = await this.authService.findUserByToken(authorization);
    const requestIp = this.extractIp(request);

    const httpRequestLog = new HttpRequestLogging(
      requestIp,
      requestData.method,
      requestData.path,
      requestData.url,
      JSON.stringify(requestData.body),
      authorization,
      user,
    );

    await this.httpLoggingRepository.save(httpRequestLog.toEntity());
  }

  private extractAuthorization(request: Request) {
    const authHeader = request.headers['authorization'];
    return authHeader ? authHeader.split('Bearer ')[1] : null;
  }

  private extractRequestData(request: Request) {
    type RequestData = {
      method: string;
      path: string;
      url: string;
      body: object;
    };

    const { method, url, body } = request;
    const path = request.route?.path;

    const requestData: RequestData = JSON.parse(
      JSON.stringify({
        method,
        path,
        url,
        body,
      }),
    );

    return requestData;
  }

  private extractIp(request: Request) {
    return (
      request.headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
      request.socket?.remoteAddress ||
      request.ip
    );
  }

  private hideSensitiveData(body: object) {
    for (const key in body) {
      if (this.sensitiveProperties.has(key)) {
        body[key] = '***';
      }
    }

    return body;
  }
}
