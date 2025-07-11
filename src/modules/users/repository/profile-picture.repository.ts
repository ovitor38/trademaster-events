import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../db/prisma/prisma.service';
import { ProfilePictureModel } from '../models/profile-picture.model';
import { ProfilePictureMapper } from '../mapper/profile-picture.mapper';

@Injectable()
export class ProfilePictureRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async save(userId: string, profilePictureModel: ProfilePictureModel) {
    const entity = ProfilePictureMapper.toEntity(profilePictureModel);
    await this.prismaService.profilePicture.create({
      data: {
        id: entity.id,
        file_name: entity.file_name,
        file_path: entity.file_path,
        user_id: userId,
      },
    });
  }

  async findByFileNameAndUserId(
    fileName: string,
    userId: string,
  ): Promise<ProfilePictureModel> {
    const entity = await this.prismaService.profilePicture.findFirst({
      where: {
        file_name: fileName,
        user_id: userId,
      },
    });

    if (!entity) return null;

    return ProfilePictureMapper.toModel(entity);
  }

  async findByUserId(userId: string): Promise<ProfilePictureModel> {
    const entity = await this.prismaService.profilePicture.findUnique({
      where: {
        user_id: userId,
      },
    });

    if (!entity) return null;

    return ProfilePictureMapper.toModel(entity);
  }

  async deleteByUserId(userId: string) {
    await this.prismaService.profilePicture.deleteMany({
      where: {
        user_id: userId,
      },
    });
  }
}
