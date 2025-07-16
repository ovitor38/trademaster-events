import { forwardRef, Module } from '@nestjs/common';
import { HttpLoggingRepository } from './http-logging.repository';
import { HttpLoggingService } from './http-logging.service';
import { HttpLoggingInterceptor } from './http-logging.interceptor';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [forwardRef(() => AuthModule)],
  controllers: [],
  providers: [
    HttpLoggingRepository,
    HttpLoggingService,
    HttpLoggingInterceptor,
  ],
  exports: [HttpLoggingRepository, HttpLoggingInterceptor],
})
export class HttpLoggingModule {}
