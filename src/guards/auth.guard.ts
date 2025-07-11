import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public-route.decorator';
import { Request } from 'express';
import { JwtManagementService } from '../modules/auth/jwt-management.service';
import { AuthenticatedModel } from '../modules/auth/models/authenticated.model';
import { UsersRepository } from '../modules/users/repository/users.repository';
import { JwtAccess } from '../modules/auth/models/jwt-access.model';
import { AuthRepository } from '../modules/auth/repositories/auth.repository';
import { AuthException } from '../exceptions/implementation/auth.exception';
import { AuthExceptionType } from '../exceptions/implementation/auth.exception.enum';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwtManagementService: JwtManagementService,
    private readonly usersRepository: UsersRepository,
    private readonly authRepository: AuthRepository,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublicRoute = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (isPublicRoute) return true;

    const request = context.switchToHttp().getRequest<Request>();
    const authorization: string | null = request?.headers
      ? request.headers['authorization']
      : null;

    if (!authorization) {
      throw new AuthException(AuthExceptionType.MISSING_AUTH_HEADER);
    }

    const bearerToken = authorization?.split('Bearer ')[1];

    if (!bearerToken) {
      throw new AuthException(AuthExceptionType.MALFORMED_BEARER_TOKEN);
    }

    const jwtAccess = await this.jwtManagementService
      .decode(bearerToken)
      .catch(() => {
        throw new AuthException(AuthExceptionType.INVALID_TOKEN);
      });

    const existsToken = await this.authRepository.existsByToken(bearerToken);
    if (!existsToken) {
      throw new AuthException(AuthExceptionType.INVALID_TOKEN);
    }

    const authenticated = await this.constructAuthenticated(
      bearerToken,
      jwtAccess,
    );

    request['authenticated'] = authenticated;

    return true;
  }

  private async constructAuthenticated(
    encodedBearerToken: string,
    decodedJwtAccess: JwtAccess,
  ): Promise<AuthenticatedModel> {
    const user = await this.usersRepository.findByEmail(decodedJwtAccess.email);

    const authenticated = new AuthenticatedModel(
      user.id,
      encodedBearerToken,
      user.email,
      user.roles,
    );

    return authenticated;
  }
}
