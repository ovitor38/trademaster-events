import { ForgotPasswordRequestModel } from '../../../../src/modules/auth/models/forgot-pwd-request.model';

export class ForgotPasswordFactory {
  constructor() {}

  static generate(userId: string): ForgotPasswordRequestModel {
    const forgotPwdRequest = ForgotPasswordRequestModel.create();
    forgotPwdRequest.userId = userId;

    return forgotPwdRequest;
  }
}
