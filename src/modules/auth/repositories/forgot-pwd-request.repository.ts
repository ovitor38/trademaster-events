import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../db/prisma/prisma.service';
import { ForgotPasswordRequestModel } from '../models/forgot-pwd-request.model';
import { ForgotPasswordRequestMapper } from '../mapper/forgot-pwd-request.mapper';

@Injectable()
export class ForgotPasswordRequestRepository {
  constructor(private readonly db: PrismaService) {}

  async save(model: ForgotPasswordRequestModel, userId: string) {
    const entity = ForgotPasswordRequestMapper.toEntity(model, userId);
    await this.db.forgotPasswordRequest.create({
      data: {
        id: entity.id,
        token: entity.token,
        is_used: entity.is_used,
        expires_at: entity.expires_at,
        user_id: entity.user_id,
        created_at: entity.created_at,
        updated_at: entity.updated_at,
      },
    });
  }

  async findByToken(token: string) {
    const entity = await this.db.forgotPasswordRequest.findUnique({
      where: {
        token,
      },
    });

    if (!entity) {
      return null;
    }

    return ForgotPasswordRequestMapper.toModel(entity);
  }

  async updateById(existsRequest: ForgotPasswordRequestModel) {
    const entity = ForgotPasswordRequestMapper.toEntity(
      existsRequest,
      existsRequest.userId,
    );
    await this.db.forgotPasswordRequest.update({
      where: {
        id: entity.id,
      },
      data: {
        token: entity.token,
        is_used: entity.is_used,
        expires_at: entity.expires_at,
        user_id: entity.user_id,
        created_at: entity.created_at,
        updated_at: entity.updated_at,
      },
    });
  }
}
