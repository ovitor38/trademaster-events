import { forwardRef, Module, OnModuleInit } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { RolesModule } from '../roles/roles.module';
import { UsersRepository } from './repository/users.repository';
import { UsersRolesRepository } from './repository/users-roles.repository';
import { AuthModule } from '../auth/auth.module';
import { ConfigService } from '@nestjs/config';
import { ProfilePictureModel } from './models/profile-picture.model';
import { ProfilePictureRepository } from './repository/profile-picture.repository';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    UsersRepository,
    UsersRolesRepository,
    ProfilePictureRepository,
  ],
  imports: [RolesModule, forwardRef(() => AuthModule)],
  exports: [UsersRepository, UsersRolesRepository, ProfilePictureRepository],
})
export class UsersModule implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    ProfilePictureModel.configure(this.configService);
  }
}
