import { ProfilePictureModel } from '../../../../src/modules/users/models/profile-picture.model';
import { PictureFactory } from '../../../utils/picture.factory';
import { TestUtils } from '../../../utils/test.utils';

export class ProfilePictureFactory {
  constructor() {}

  static async generate(userId: string): Promise<ProfilePictureModel> {
    const [, buffer] = await PictureFactory.generatePicture();
    const pfp = new ProfilePictureModel();
    const [folder, file] = pfp.buildFileAndFolder('image/jpeg', userId);

    TestUtils.writeFile(folder, file, buffer);

    return pfp;
  }
}
