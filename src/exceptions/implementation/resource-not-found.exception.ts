import { BaseCustomException } from '../abstract/base-custom.exception';
import { BaseExceptionRegistry } from '../abstract/exception-registry';
import { ExceptionDetails } from '../abstract/i.exception-details';
import { ResourcesFields } from './resource-field.exception.enum';
import { Resources } from './resource.exception.enum';

export class ResourceNotFoundRegistry extends BaseExceptionRegistry<Resources> {
  protected registry: Record<Resources, ExceptionDetails> = {
    [Resources.USER]: {
      status: 404,
      error: 'UserNotFound',
      messageTemplate: (args) =>
        `${Resources.USER} com ${args.field}='${args.value}' não encontrado.`,
    },
    [Resources.EMPLOYEE]: {
      status: 404,
      error: 'EmployeeNotFound',
      messageTemplate: (args) =>
        `${Resources.EMPLOYEE} com ${args.field}='${args.value}' não encontrado.`,
    },
    [Resources.COLLABORATOR]: {
      status: 404,
      error: 'CollaboratorNotFound',
      messageTemplate: (args) =>
        `${Resources.COLLABORATOR} com ${args.field}='${args.value}' não encontrado.`,
    },
    [Resources.MANAGER]: {
      status: 404,
      error: 'ManagerNotFound',
      messageTemplate: (args) =>
        `${Resources.MANAGER} com ${args.field}='${args.value}' não encontrado.`,
    },
    [Resources.ROLE]: {
      status: 404,
      error: 'RoleNotFound',
      messageTemplate: (args) =>
        `${Resources.ROLE} com ${args.field}='${args.value}' não encontrada.`,
    },
    [Resources.PROFILE_PICTURE]: {
      status: 404,
      error: 'ProfilePictureNotFound',
      messageTemplate: (args) =>
        `${Resources.PROFILE_PICTURE} com ${args.field}='${args.value}' não encontrada.`,
    },
    [Resources.WORKPLACE]: {
      status: 404,
      error: 'WorkplaceNotFound',
      messageTemplate: (args) =>
        `${Resources.WORKPLACE} com ${args.field}='${args.value}' não encontrado.`,
    },
    [Resources.PRODUCT_ACTION]: {
      status: 404,
      error: 'ProductActionNotFound',
      messageTemplate: (args) =>
        `${Resources.PRODUCT_ACTION} com ${args.field}='${args.value}' não encontrado.`,
    },
    [Resources.INVENTORY]: {
      status: 404,
      error: 'InventoryNotFound',
      messageTemplate: (args) =>
        `${Resources.INVENTORY} com ${args.field}='${args.value}' não encontrado.`,
    },
    [Resources.TOKEN]: {
      status: 404,
      error: 'TokenNotFound',
      messageTemplate: (args) =>
        `${Resources.TOKEN} ${args.value} não encontrado.`,
    },
    [Resources.REFERENCE]: {
      status: 404,
      error: 'ReferenceNotFound',
      messageTemplate: (args) =>
        `Producto com ${args.field} = '${args.value}' não encontrado.`,
    },
    [Resources.ACTIONABLE_PRODUCT]: {
      status: 404,
      error: 'ActionableProductNotFound',
      messageTemplate: (args) =>
        `Não foram encontrados ${Resources.ACTIONABLE_PRODUCT} para o producto com ${args.field} = '${args.value}'.`,
    },
    [Resources.ERP_PRODUCT]: {
      status: 404,
      error: 'ErpProductNotFound',
      messageTemplate: (args) =>
        `Produto ERP com ${args.field} = '${args.value}' não encontrado.`,
    },
    [Resources.JUSTIFICATION]: {
      status: 404,
      error: 'JustificationNotFound',
      messageTemplate: () =>
        `Quando a contagem final não é válida, o campo ${Resources.JUSTIFICATION} deve ser preenchido.`,
    },
    [Resources.PRODUCT_COUNT]: {
      status: 404,
      error: 'InventoryProductNotFound',
      messageTemplate: (args) =>
        `${Resources.PRODUCT_COUNT} com ${args.field} '${args.value}' não encontrada.`,
    },
    [Resources.INVENTORY_PRODUCT_RESULT]: {
      status: 404,
      error: 'InventoryProductResultNotFound',
      messageTemplate: (args) =>
        `${Resources.INVENTORY_PRODUCT_RESULT} com ${args.field} '${args.value}' não encontrado.`,
    },
    [Resources.USER_PAIR]: {
      status: 404,
      error: 'UserPairNotFound',
      messageTemplate: (args) =>
        `${Resources.USER_PAIR} com ${args.field} '${args.value}' não encontrada.`,
    },
    [Resources.USER_PAIR_FINISHED]: {
      status: 404,
      error: 'UserPairFinishedNotFound',
      messageTemplate: () => `${Resources.USER_PAIR_FINISHED}  não encontrada.`,
    },
  };
}

export class ResourceNotFoundException extends BaseCustomException {
  constructor(resource: Resources, field: ResourcesFields, value: string) {
    super(resource, new ResourceNotFoundRegistry(), {
      field,
      value,
    });
  }
}
