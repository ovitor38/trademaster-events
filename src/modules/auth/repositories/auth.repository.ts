import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../db/prisma/prisma.service';
import { AuthModel } from '../models/auth.model';
import { AuthMapper } from '../mapper/auth.mapper';
import { UserMapper } from 'src/modules/users/mapper/user.mapper';

@Injectable()
export class AuthRepository {
  constructor(private readonly db: PrismaService) {}

  async save(userId: string, auth: AuthModel) {
    await this.db.auth.create({
      data: {
        id: auth.id,
        user_id: userId,
        token: auth.token,
        expires_at: auth.expiresAt,
      },
    });
  }

  async deleteByUserId(userId: string) {
    await this.db.auth.deleteMany({
      where: {
        user_id: userId,
      },
    });
  }

  async existsByToken(token: string): Promise<boolean> {
    const count = await this.db.auth.count({
      where: {
        token,
      },
    });
    return count > 0;
  }

  async deleteByToken(token: string) {
    await this.db.auth.deleteMany({
      where: {
        token,
      },
    });
  }

  async findByToken(token: string): Promise<AuthModel | null> {
    const result = await this.db.auth.findFirst({
      where: { token },
      include: {
        user: true,
      },
    });

    if (!result) {
      return null;
    }

    const user = UserMapper.toModel(result.user);
    return AuthMapper.toModel(result, user);
  }
}
