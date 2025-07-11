import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserModel } from '../users/models/user.model';
import { JwtAccess } from './models/jwt-access.model';
import { instanceToPlain } from 'class-transformer';

@Injectable()
export class JwtManagementService {
  constructor(private readonly nestJwtService: JwtService) {}

  async sign(user: UserModel): Promise<string> {
    const jwt = JwtAccess.fromUser(user);

    const plainJwt = this.toPlainObject(jwt);

    const jwtAccess = await this.nestJwtService.signAsync(plainJwt);

    return jwtAccess;
  }

  async decode(token: string) {
    const jwt = await this.nestJwtService.verifyAsync<JwtAccess>(token);

    return jwt;
  }

  toPlainObject(object: object) {
    const plain = instanceToPlain(object);

    Object.keys(plain).forEach((key) => {
      if (plain[key] === undefined) {
        delete plain[key];
      }
    });

    return plain;
  }
}
