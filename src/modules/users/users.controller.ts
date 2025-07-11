import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  UseInterceptors,
  UploadedFile,
  StreamableFile,
  Put,
  Res,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateEmployeeDto } from './dto/req/create-employee.dto';
import { UpdateEmployeeDto } from './dto/req/update-employee.dto';
import {
  ApiBody,
  ApiConsumes,
  ApiResponse,
  ApiSecurity,
} from '@nestjs/swagger';
import { CreateEmployeeResDto } from './dto/res/create-employee.dto';
import { ListEmployeeResDto } from './dto/res/list-employee.dto';
import { ShowEmployeeResDto } from './dto/res/show-employee.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadFileDataDto } from '../../utils/upload-file.req.dto';
import { plainToClass } from 'class-transformer';
import { UploadEmployeePictureDto } from './dto/req/upload-employee-picture.dto';
import { CreateEmployeeApiBody } from './dto/req/create-employee.api-body';
import { UpdateEmployeePictureApiBody } from './dto/req/update-employee-picture.api-body';
import { Public } from '../../decorators/public-route.decorator';
import { BuildApiBaseUrl } from '../../decorators/api-base-url.decorator';
import { Response } from 'express';
import { FileValidationPipe } from '../../utils/file-validation.pipe';
import { UpdateEmployeePasswordDto } from './dto/req/update-employee-password.dto';
import { Authenticated } from '../../decorators/authenticated.decorator';
import { AuthenticatedModel } from '../auth/models/authenticated.model';
import { AppHttpException } from 'src/errors/generic-exception';

@ApiSecurity('bearer')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateEmployeeApiBody })
  @ApiResponse({ status: 201, type: CreateEmployeeResDto })
  create(
    @Body() createUserDto: CreateEmployeeDto,
    @BuildApiBaseUrl() apiBaseUrl: string,
    @UploadedFile(new FileValidationPipe(false)) file?: UploadFileDataDto,
  ) {
    const fileDto = file ? plainToClass(UploadEmployeePictureDto, file) : null;
    return this.usersService.create(createUserDto, fileDto, apiBaseUrl);
  }

  @Get()
  @Public()
  @ApiResponse({ status: 200, type: ListEmployeeResDto, isArray: true })
  findAll(@BuildApiBaseUrl() apiBaseUrl: string) {
    throw new AppHttpException('This is a test error');
    return this.usersService.findAll(apiBaseUrl);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: ShowEmployeeResDto })
  findOne(@Param('id') id: string, @BuildApiBaseUrl() apiBaseUrl: string) {
    return this.usersService.findOne(id, apiBaseUrl);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, type: ShowEmployeeResDto })
  update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateEmployeeDto,
    @BuildApiBaseUrl() apiBaseUrl: string,
  ) {
    return this.usersService.update(id, updateUserDto, apiBaseUrl);
  }

  @Patch(':id/password')
  updatePassword(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateEmployeePasswordDto,
    @Authenticated() authenticated: AuthenticatedModel,
  ) {
    return this.usersService.updatePassword(id, updateUserDto, authenticated);
  }

  @Put(':id/picture')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateEmployeePictureApiBody })
  @ApiResponse({
    status: 201,
    description: 'Foto do usuário criada com sucesso.',
  })
  @ApiResponse({
    status: 200,
    description: 'Foto do usuário atualizada com sucesso.',
  })
  async upsertPicture(
    @Param('id') id: string,
    @UploadedFile(new FileValidationPipe()) file: UploadFileDataDto,
    @BuildApiBaseUrl() apiBaseUrl: string,
    @Res() res: Response,
  ) {
    const fileDto = plainToClass(UploadEmployeePictureDto, file);
    const upsert = await this.usersService.upsertPicture(
      id,
      fileDto,
      apiBaseUrl,
    );
    res.status(upsert.status).send(upsert.body);
  }

  @Get(':userId/picture/:pictureNameId')
  @Public()
  @ApiResponse({ status: 200, description: 'Retorna a foto do usuário.' })
  async showPicture(
    @Param('userId') userId: string,
    @Param('pictureNameId') pictureNameId: string,
  ) {
    const [mime, stream] = await this.usersService.showPicture(
      userId,
      pictureNameId,
    );

    return new StreamableFile(stream, { type: mime });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiResponse({ status: 204, description: 'Usuário deletado com sucesso.' })
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
