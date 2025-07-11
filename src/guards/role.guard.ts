import { Injectable, CanActivate, UnauthorizedException } from '@nestjs/common';
import { apiKeyPermission } from '../constants/api-key-permission';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(): boolean {
    const role = apiKeyPermission.role;

    if (role !== 'ADMIN') {
      throw new UnauthorizedException(
        'You must be an admin to access this resource',
      );
    }

    return true;
  }
}
