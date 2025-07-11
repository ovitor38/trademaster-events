import { AuthenticatedModel } from '../../../../src/modules/auth/models/authenticated.model';
import { AuthService } from '../../../../src/modules/auth/auth.service';
import { UsersRepository } from '../../../../src/modules/users/repository/users.repository';
import { INestApplication } from '@nestjs/common';
import { UserModel } from '../../../../src/modules/users/models/user.model';

export class AuthFactory {
  private readonly authService: AuthService;
  private readonly usersRepository: UsersRepository;

  constructor(app: INestApplication) {
    this.authService = app.get(AuthService);
    this.usersRepository = app.get(UsersRepository);
  }

  async sampleAuthUser(user: UserModel): Promise<AuthenticatedModel> {
    await this.usersRepository.save(user);

    const auth = await this.authService.createUserAuth(user);

    const authenticated = new AuthenticatedModel(
      user.id,
      auth.token,
      user.email,
      user.roles,
    );

    return authenticated;
  }
}
