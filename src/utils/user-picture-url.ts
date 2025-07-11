import { UserModel } from '../modules/users/models/user.model';

export class UserPictureUrl {
  static build(apiBaseUrl: string, user: UserModel): string | null {
    if (!user.pictureUrl) {
      return null;
    }

    const pictureUrl = `${apiBaseUrl}/users/${user.id}/picture/${user.pictureUrl}`;

    return pictureUrl;
  }
}
