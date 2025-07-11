import { Injectable } from '@nestjs/common';
import { ReadStream } from 'fs';
import * as bcrypt from 'bcrypt';
import { CreateEmployeeDto } from './dto/req/create-employee.dto';
import { UpdateEmployeeDto } from './dto/req/update-employee.dto';
import { UserModel } from './models/user.model';
import { UserRoleModel } from './models/user-role.model';
import { UsersRepository } from './repository/users.repository';
import { UsersRolesRepository } from './repository/users-roles.repository';
import { CreateEmployeeResDto } from './dto/res/create-employee.dto';
import { ListEmployeeResDto } from './dto/res/list-employee.dto';
import { ShowEmployeeResDto } from './dto/res/show-employee.dto';
import { UsersException } from '../../exceptions/implementation/users.exception';
import { UsersExceptionType } from '../../exceptions/implementation/users.exception.enum';
import { ResourceNotFoundException } from '../../exceptions/implementation/resource-not-found.exception';
import { Resources } from '../../exceptions/implementation/resource.exception.enum';
import { ResourcesFields } from '../../exceptions/implementation/resource-field.exception.enum';
import { AuthRepository } from '../auth/repositories/auth.repository';
import { UploadEmployeePictureDto } from './dto/req/upload-employee-picture.dto';
import { ProfilePictureModel } from './models/profile-picture.model';
import { FileManager } from '../../utils/file-manager';
import { ProfilePictureRepository } from './repository/profile-picture.repository';
import { UserPictureUrl } from '../../utils/user-picture-url';
import { AuthenticatedModel } from '../auth/models/authenticated.model';
import { UpdateEmployeePasswordDto } from './dto/req/update-employee-password.dto';
import { RolesEnum } from '../roles/models/role.model';
import { RolesRepository } from '../roles/roles.repository';
import { RoleEnumMapper } from '../roles/mapper/role-enum.mapper';

@Injectable()
export class UsersService {
  constructor(
    private readonly rolesRepository: RolesRepository,
    private readonly usersRepository: UsersRepository,
    private readonly usersRolesRepository: UsersRolesRepository,
    private readonly authRepository: AuthRepository,
    private readonly profilePictureRepository: ProfilePictureRepository,
  ) {}

  async create(
    createUserDto: CreateEmployeeDto,
    userPictureFile: UploadEmployeePictureDto | null,
    apiBaseUrl: string,
  ) {
    const roleEnumDto = RoleEnumMapper.toEnum(createUserDto.roles);

    if (!roleEnumDto)
      throw new ResourceNotFoundException(
        Resources.ROLE,
        ResourcesFields.NAME,
        createUserDto.roles,
      );

    const existsUserByEmail = await this.usersRepository.existsByEmail(
      createUserDto.email,
    );

    if (existsUserByEmail)
      throw new UsersException(UsersExceptionType.EMAIL_ALREADY_EXISTS, {
        email: createUserDto.email,
      });

    const role = await this.rolesRepository.findByEnumValue(roleEnumDto);

    const userRole = new UserRoleModel(role, new Date());

    const passwordHash = await bcrypt.hash(createUserDto.password, 10);

    const user = new UserModel(
      createUserDto.email,
      passwordHash,
      createUserDto.name,
      createUserDto.position,
      [userRole],
      null,
      createUserDto.workplace,
      null,
      createUserDto.cpf,
      createUserDto.phone,
      createUserDto.birthdate,
      createUserDto.notes,
    );

    let pfp: ProfilePictureModel = null;
    if (userPictureFile) {
      pfp = new ProfilePictureModel();
      const [folder, file] = pfp.buildFileAndFolder(
        userPictureFile.mimetype,
        user.id,
      );

      user.pictureUrl = pfp.fileName;

      FileManager.write(folder, file, userPictureFile.buffer);
    }

    await this.usersRepository.save(user);
    await this.usersRolesRepository.save(user.id, userRole);
    if (userPictureFile) await this.profilePictureRepository.save(user.id, pfp);

    return new CreateEmployeeResDto(user, apiBaseUrl);
  }

  async findAll(apiBaseUrl: string) {
    const users = await this.usersRepository.findAll();

    const listEmployeeDto = users.map(
      (user) => new ListEmployeeResDto(user, apiBaseUrl),
    );

    return listEmployeeDto;
  }

  async findOne(id: string, apiBaseUrl: string) {
    const user = await this.usersRepository.findById(id);

    if (!user)
      throw new ResourceNotFoundException(
        Resources.USER,
        ResourcesFields.ID,
        id,
      );

    return new ShowEmployeeResDto(user, apiBaseUrl);
  }

  async update(
    id: string,
    updateUserDto: UpdateEmployeeDto,
    apiBaseUrl: string,
  ) {
    const user = await this.usersRepository.findById(id);

    if (!user)
      throw new ResourceNotFoundException(
        Resources.USER,
        ResourcesFields.ID,
        id,
      );

    user.name = updateUserDto.name || user.name;
    user.email = updateUserDto.email || user.email;
    user.cpf = updateUserDto.cpf || user.cpf;
    user.workplace = updateUserDto.workplace || user.workplace;
    user.position = updateUserDto.position || user.position;
    user.phone = updateUserDto.phone || user.phone;
    user.birthdate = updateUserDto.birthdate || user.birthdate;
    user.notes = updateUserDto.notes || user.notes;

    if (updateUserDto.roles) {
      user.roles = await this.manageUserRoles(
        id,
        updateUserDto.roles,
        user.roles,
      );
    }

    await this.usersRepository.updateById(id, user);

    return new ShowEmployeeResDto(user, apiBaseUrl);
  }

  async updatePassword(
    id: string,
    updateUserDto: UpdateEmployeePasswordDto,
    authenticated: AuthenticatedModel,
  ) {
    const isAuthorized = authenticated.roles.find(
      (userRole) => userRole.role.enumValue === RolesEnum.ADMINISTRATOR,
    );

    if (!isAuthorized) {
      throw new UsersException(UsersExceptionType.UNAUTHORIZED_UPDATE_PASSWORD);
    }

    const exists = await this.usersRepository.existsById(id);

    if (!exists) {
      throw new ResourceNotFoundException(
        Resources.USER,
        ResourcesFields.ID,
        id,
      );
    }

    if (updateUserDto.newPassword !== updateUserDto.confirmNewPassword) {
      throw new UsersException(
        UsersExceptionType.PASSWORD_CONFIRMATION_MISMATCH,
      );
    }

    const passwordHash = await bcrypt.hash(updateUserDto.newPassword, 10);

    await this.usersRepository.updatePasswordById(id, passwordHash);
  }

  async remove(id: string) {
    const user = await this.usersRepository.findById(id);

    if (!user)
      throw new ResourceNotFoundException(
        Resources.USER,
        ResourcesFields.ID,
        id,
      );

    const existsPfp = await this.profilePictureRepository.findByUserId(id);

    if (existsPfp) {
      await this.profilePictureRepository.deleteByUserId(id);
      FileManager.delete(existsPfp.filePath);
    }

    await this.usersRolesRepository.deleteByUserId(id);
    await this.authRepository.deleteByUserId(id);
    await this.usersRepository.deleteById(id);
  }

  async showPicture(
    userId: string,
    pictureNameId: string,
  ): Promise<[mimetype: string, stream: ReadStream]> {
    const user = await this.usersRepository.findById(userId);

    if (!user)
      throw new ResourceNotFoundException(
        Resources.USER,
        ResourcesFields.ID,
        userId,
      );

    const pfp = await this.profilePictureRepository.findByFileNameAndUserId(
      pictureNameId,
      userId,
    );

    if (!pfp)
      throw new ResourceNotFoundException(
        Resources.PROFILE_PICTURE,
        ResourcesFields.PICTURE_NAME_ID,
        pictureNameId,
      );

    const [mime, fileStream] = FileManager.buildReadStream(pfp.filePath);

    return [mime, fileStream];
  }

  async upsertPicture(
    id: string,
    fileDto: UploadEmployeePictureDto,
    apiBaseUrl: string,
  ) {
    const user = await this.usersRepository.findById(id);

    if (!user)
      throw new ResourceNotFoundException(
        Resources.USER,
        ResourcesFields.ID,
        id,
      );

    const existsPfp = await this.profilePictureRepository.findByUserId(id);

    let status: number = null;

    if (existsPfp) {
      const newPfp = new ProfilePictureModel();
      const [folder, file] = newPfp.buildFileAndFolder(
        fileDto.mimetype,
        user.id,
      );

      user.pictureUrl = newPfp.fileName;
      FileManager.delete(existsPfp.filePath);
      FileManager.write(folder, file, fileDto.buffer);

      await this.profilePictureRepository.deleteByUserId(id);
      await this.profilePictureRepository.save(user.id, newPfp);
      await this.usersRepository.updateById(id, user);

      status = 200;
      const res = {
        status: status,
        body: { pictureUrl: UserPictureUrl.build(apiBaseUrl, user) },
      };

      return res;
    }

    const pfp = new ProfilePictureModel();
    const [folder, file] = pfp.buildFileAndFolder(fileDto.mimetype, user.id);
    user.pictureUrl = pfp.fileName;

    FileManager.write(folder, file, fileDto.buffer);
    await this.profilePictureRepository.save(user.id, pfp);
    await this.usersRepository.updateById(id, user);

    status = 201;
    const res = {
      status: status,
      body: { pictureUrl: UserPictureUrl.build(apiBaseUrl, user) },
    };

    return res;
  }

  private async manageUserRoles(
    userId: string,
    newUserRoles: string[],
    currentUserRoles: UserRoleModel[],
  ): Promise<UserRoleModel[]> {
    const invalidRoles =
      await this.rolesRepository.findNonExistentInEnumValueList(newUserRoles);

    if (invalidRoles.length > 0) {
      throw new ResourceNotFoundException(
        Resources.ROLE,
        ResourcesFields.NAME,
        invalidRoles.join(', '),
      );
    }

    const roleList = await this.rolesRepository.findAll();

    const currentUserRolesMap = new Map(
      currentUserRoles.map((userRole) => [userRole.role.enumValue, userRole]),
    );

    const roleMap = new Map(roleList.map((role) => [role.enumValue, role]));

    const deleteRoleIdList: string[] = [];
    const addUserRoleList: UserRoleModel[] = [];

    const updatedUserRolesMap = new Map(
      currentUserRoles.map((ur) => [ur.role.enumValue, ur]),
    );

    roleList.forEach((role) => {
      if (
        !newUserRoles.includes(role.enumValue) &&
        currentUserRolesMap.has(role.enumValue)
      ) {
        const roleId = roleMap.get(role.enumValue).id;
        deleteRoleIdList.push(roleId);
        updatedUserRolesMap.delete(role.enumValue);
      }
    });

    newUserRoles.forEach((role) => {
      const roleEnum = RoleEnumMapper.toEnum(role);

      if (!currentUserRolesMap.has(roleEnum)) {
        const userRole = new UserRoleModel(roleMap.get(roleEnum), new Date());
        addUserRoleList.push(userRole);
        updatedUserRolesMap.set(roleEnum, userRole);
      }
    });

    await Promise.all([
      this.usersRolesRepository.deleteByUserIdAndRoleIdList(
        userId,
        deleteRoleIdList,
      ),
      this.usersRolesRepository.saveList(userId, addUserRoleList),
    ]);

    const updatedUserRoles = Array.from(updatedUserRolesMap.values());

    return updatedUserRoles;
  }
}
