import { UserPairModel } from '../../../../src/modules/inventories/models/user-pair.model';
import { UserModel } from '../../../../src/modules/users/models/user.model';

export class UsersPairsFactory {
  constructor() {}

  static fromUserPair([userA, userB]: [UserModel, UserModel]): UserPairModel {
    const userPair = new UserPairModel(userA, userB);

    return userPair;
  }
}
