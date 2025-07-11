import { BaseCustomException } from '../abstract/base-custom.exception';
import { BaseExceptionRegistry } from '../abstract/exception-registry';
import { ExceptionDetails } from '../abstract/i.exception-details';
import { AuthExceptionType } from './auth.exception.enum';

export class AuthExceptionRegistry extends BaseExceptionRegistry<AuthExceptionType> {
  protected registry: Record<AuthExceptionType, ExceptionDetails> = {
    [AuthExceptionType.INVALID_CREDENTIALS]: {
      status: 401,
      error: 'InvalidCredentials',
      messageTemplate: () => 'Email ou senha incorretos.',
    },
    [AuthExceptionType.INVALID_TOKEN]: {
      status: 401,
      error: 'InvalidToken',
      messageTemplate: () => 'Token de acesso inválido.',
    },
    [AuthExceptionType.TOKEN_ALREADY_USED]: {
      status: 409,
      error: 'TokenAlreadyUsed',
      messageTemplate: () => 'Token já foi utilizado.',
    },
    [AuthExceptionType.TOKEN_EXPIRED]: {
      status: 409,
      error: 'TokenExpired',
      messageTemplate: () => 'Token expirado.',
    },
    [AuthExceptionType.PASSWORD_MISMATCH]: {
      status: 400,
      error: 'PasswordMismatch',
      messageTemplate: () => 'Senha e confirmação não coincidem.',
    },
    [AuthExceptionType.MISSING_AUTH_HEADER]: {
      status: 401,
      error: 'MissingAuthHeader',
      messageTemplate: () =>
        'Header de autenticação com Bearer token está ausente.',
    },
    [AuthExceptionType.MALFORMED_BEARER_TOKEN]: {
      status: 401,
      error: 'MalformedBearerToken',
      messageTemplate: () => 'Bearer token ausente ou malformado.',
    },
    [AuthExceptionType.INSUFFICIENT_PERMISSION]: {
      status: 403,
      error: 'InsufficientPermission',
      messageTemplate: () =>
        'Usuário não tem permissão para acessar este recurso.',
    },
    [AuthExceptionType.INSUFFICIENT_AUTHORIZATION]: {
      status: 403,
      error: 'InsufficientAuthorization',
      messageTemplate: () =>
        'Usuário não tem autorização para acessar este recurso.',
    },
  };
}

export class AuthException extends BaseCustomException {
  constructor(exceptionType: AuthExceptionType, args: any = {}) {
    super(exceptionType, new AuthExceptionRegistry(), args);
  }
}
