import { Injectable, Logger } from '@nestjs/common';
import { LoginEmployeeDto } from './dto/req/login-user.dto';
import { UsersRepository } from '../users/repository/users.repository';
import * as bcrypt from 'bcrypt';
import { AuthModel } from './models/auth.model';
import { JwtManagementService } from './jwt-management.service';
import { AuthRepository } from './repositories/auth.repository';
import { LoginEmployeeResDto } from './dto/res/login-user.dto';
import { AuthenticatedModel } from './models/authenticated.model';
import { ForgotPasswordRequestDto } from './dto/req/forgot-password-request.dto';
import { MailerService } from '../../services/mailer/mailer.service';
import { ForgotPasswordRequestModel } from './models/forgot-pwd-request.model';
import { ForgotPasswordRequestRepository } from './repositories/forgot-pwd-request.repository';
import { ForgotPasswordResetDto } from './dto/req/forgot-password-reset.dto';
import { AuthException } from '../../exceptions/implementation/auth.exception';
import { AuthExceptionType } from '../../exceptions/implementation/auth.exception.enum';
import { UserModel } from '../users/models/user.model';
import { UserPictureUrl } from '../../utils/user-picture-url';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtManagementService: JwtManagementService,
    private readonly authRepository: AuthRepository,
    private readonly mailerService: MailerService,
    private readonly forgotPasswordRequestRepository: ForgotPasswordRequestRepository,
  ) {}

  async createUserAuth(user: UserModel) {
    const jwt = await this.jwtManagementService.sign(user);

    const auth = new AuthModel(jwt);

    await this.authRepository.deleteByUserId(user.id);
    await this.authRepository.save(user.id, auth);

    return auth;
  }

  async login(loginDto: LoginEmployeeDto, apiBaseUrl: string) {
    const existsByEmail = await this.usersRepository.findByEmail(
      loginDto.email,
    );

    if (!existsByEmail) {
      throw new AuthException(AuthExceptionType.INVALID_CREDENTIALS);
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      existsByEmail.password,
    );

    if (!isPasswordValid) {
      throw new AuthException(AuthExceptionType.INVALID_CREDENTIALS);
    }

    existsByEmail.pictureUrl = existsByEmail.pictureUrl
      ? UserPictureUrl.build(apiBaseUrl, existsByEmail)
      : null;
    const auth = await this.createUserAuth(existsByEmail);

    return new LoginEmployeeResDto(auth.token);
  }

  async logout(authenticated: AuthenticatedModel) {
    const bearerToken = authenticated.tokenEncoded;
    const exists = await this.authRepository.existsByToken(bearerToken);

    if (!exists) {
      throw new AuthException(AuthExceptionType.INVALID_TOKEN);
    }

    await this.authRepository.deleteByToken(bearerToken);

    return;
  }

  async forgotPasswordRequest(
    requestPasswordResetDto: ForgotPasswordRequestDto,
  ) {
    const existsByEmail = await this.usersRepository.findByEmail(
      requestPasswordResetDto.email,
    );

    if (!existsByEmail) {
      this.logger.log(`Email="${requestPasswordResetDto.email}" not found`);
      return;
    }

    const model = ForgotPasswordRequestModel.create();

    this.forgotPasswordRequestRepository
      .save(model, existsByEmail.id)
      .then(() => {
        this.logger.log(
          `Forgot password request created for email="${existsByEmail.email}"`,
        );

        return this.mailerService.sendForgotPasswordEmail(
          existsByEmail.email,
          model.token,
        );
      });
  }

  async forgotPasswordReset(
    token: string,
    forgotPasswordResetDto: ForgotPasswordResetDto,
  ) {
    const passwordMatch =
      forgotPasswordResetDto.password ===
      forgotPasswordResetDto.passwordConfirmation;

    if (!passwordMatch) {
      throw new AuthException(AuthExceptionType.PASSWORD_MISMATCH);
    }

    const existsRequest =
      await this.forgotPasswordRequestRepository.findByToken(token);

    if (!existsRequest) {
      throw new AuthException(AuthExceptionType.INVALID_TOKEN);
    }

    if (existsRequest.isRequestUsed()) {
      throw new AuthException(AuthExceptionType.TOKEN_ALREADY_USED);
    }

    if (existsRequest.isRequestExpired()) {
      throw new AuthException(AuthExceptionType.TOKEN_EXPIRED);
    }

    const newHashedPassword = await bcrypt.hash(
      forgotPasswordResetDto.password,
      10,
    );

    await this.usersRepository.updatePasswordById(
      existsRequest.userId,
      newHashedPassword,
    );

    existsRequest.isUsed = true;
    await this.forgotPasswordRequestRepository.updateById(existsRequest);

    return;
  }

  async findUserByToken(token: string) {
    const auth = await this.authRepository.findByToken(token);

    if (!auth) {
      throw new AuthException(AuthExceptionType.INVALID_CREDENTIALS);
    }

    const user = await this.usersRepository.findById(auth.userModel.id);

    return user;
  }
}
