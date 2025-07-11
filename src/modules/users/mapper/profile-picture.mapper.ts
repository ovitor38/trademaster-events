import { ProfilePictureEntity } from '../entities/profile-picture.entity';
import { ProfilePictureModel } from '../models/profile-picture.model';

export class ProfilePictureMapper {
  static toEntity(model: ProfilePictureModel): ProfilePictureEntity {
    return new ProfilePictureEntity(
      model.id,
      model.fileName,
      model.filePath,
      model.createdAt,
      model.updatedAt,
    );
  }

  static toModel(entity: ProfilePictureEntity): ProfilePictureModel {
    return new ProfilePictureModel(
      entity.file_name,
      entity.file_path,
      entity.id,
      entity.created_at,
      entity.updated_at,
    );
  }
}
