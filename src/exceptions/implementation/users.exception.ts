import { BaseCustomException } from '../abstract/base-custom.exception';
import { BaseExceptionRegistry } from '../abstract/exception-registry';
import { ExceptionDetails } from '../abstract/i.exception-details';
import { UsersExceptionType } from './users.exception.enum';

export class UsersExceptionRegistry extends BaseExceptionRegistry<UsersExceptionType> {
  protected registry: Record<UsersExceptionType, ExceptionDetails> = {
    [UsersExceptionType.USER_NOT_FOUND]: {
      status: 404,
      error: 'UserNotFound',
      messageTemplate: (args) => `Usuário com id='${args.id}' não encontrado.`,
    },
    [UsersExceptionType.EMAIL_ALREADY_EXISTS]: {
      status: 409,
      error: 'EmailAlreadyExists',
      messageTemplate: (args) => `Email '${args.email}' já existe.`,
    },
    [UsersExceptionType.INVALID_ROLE]: {
      status: 400,
      error: 'InvalidRole',
      messageTemplate: (args) =>
        `Lista de permissões com valores '${args.roles}' é inválida.`,
    },
    [UsersExceptionType.UNAUTHORIZED_UPDATE_PASSWORD]: {
      status: 403,
      error: 'UnauthorizedUpdatePassword',
      messageTemplate: () =>
        `Usuário não tem permissão para esta atualização de senha.`,
    },
    [UsersExceptionType.PASSWORD_CONFIRMATION_MISMATCH]: {
      status: 400,
      error: 'PasswordConfirmationMismatch',
      messageTemplate: () =>
        `A confirmação de senha não confere com a senha informada.`,
    },
  };
}

export class UsersException extends BaseCustomException {
  constructor(exceptionType: UsersExceptionType, args: any = {}) {
    super(exceptionType, new UsersExceptionRegistry(), args);
  }
}
