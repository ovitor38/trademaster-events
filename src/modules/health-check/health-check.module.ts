import { Module } from '@nestjs/common';
import { HealthCheckService } from './health-check.service';
import { HealthCheckController } from './health-check.controller';
import { PrismaService } from '../../db/prisma/prisma.service';

@Module({
  controllers: [HealthCheckController],
  providers: [HealthCheckService, PrismaService],
})
export class HealthCheckModule {}
