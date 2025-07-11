import {
  Body,
  Controller,
  Post,
  HttpCode,
  Delete,
  Param,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginEmployeeDto } from './dto/req/login-user.dto';
import { ApiResponse, ApiSecurity } from '@nestjs/swagger';
import { LoginEmployeeResDto } from './dto/res/login-user.dto';
import { Public } from '../../decorators/public-route.decorator';
import { Authenticated } from '../../decorators/authenticated.decorator';
import { AuthenticatedModel } from './models/authenticated.model';
import { ForgotPasswordRequestDto } from './dto/req/forgot-password-request.dto';
import { ForgotPasswordResetDto } from './dto/req/forgot-password-reset.dto';
import { BuildApiBaseUrl } from '../../decorators/api-base-url.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  @Public()
  @ApiResponse({ status: 201, type: LoginEmployeeResDto })
  async create(
    @Body() loginDto: LoginEmployeeDto,
    @BuildApiBaseUrl() apiBaseUrl: string,
  ) {
    return this.authService.login(loginDto, apiBaseUrl);
  }

  @Delete('/logout')
  @HttpCode(204)
  @ApiSecurity('bearer')
  @ApiResponse({ status: 204, description: 'Logout concluído com sucesso' })
  async logout(@Authenticated() authenticated: AuthenticatedModel) {
    return this.authService.logout(authenticated);
  }

  @Post('/forgot-password-request')
  @Public()
  @HttpCode(204)
  async forgotPasswordRequest(
    @Body() requestPasswordResetDto: ForgotPasswordRequestDto,
  ) {
    return this.authService.forgotPasswordRequest(requestPasswordResetDto);
  }

  @Post('/forgot-password-reset/:token')
  @Public()
  @HttpCode(204)
  async forgotPasswordReset(
    @Param('token') token: string,
    @Body() forgotPasswordResetDto: ForgotPasswordResetDto,
  ) {
    return this.authService.forgotPasswordReset(token, forgotPasswordResetDto);
  }
}
