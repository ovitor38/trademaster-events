import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';
import { execSync } from 'child_process';
import { seedRoles } from '../../prisma/seeds/scripts/1-roles';
import { seedProductActions } from '../../prisma/seeds/scripts/4-product-actions';

@Injectable()
export class PrismaServiceTest extends PrismaClient implements OnModuleInit {
  private readonly logger = new Logger(PrismaServiceTest.name);
  private configService: ConfigService;
  private static isSeeded = false;
  private static isMigrated = false;

  constructor(configService: ConfigService) {
    super({
      datasourceUrl: configService.getOrThrow(`POSTGRES_DB_TEST_URL`),
    });
    this.configService = configService;
  }

  async onModuleInit() {
    await this.$connect();
    const throwable = Error(`Failed to establish connection to the database`);

    if (!PrismaServiceTest.isMigrated) {
      const databaseUrl = this.configService.getOrThrow('POSTGRES_DB_TEST_URL');

      try {
        execSync(`npx prisma migrate deploy`, {
          env: {
            DATABASE_URL: databaseUrl,
          },
        });
        PrismaServiceTest.isMigrated = true;
      } catch (error) {
        this.logger.error(`Prisma migrate deploy failed: ${error.message}`);
        this.logger.error(error);
        throw throwable;
      }
    }

    if (!PrismaServiceTest.isSeeded) {
      try {
        await seedRoles(this, this.logger);
        await seedProductActions(this, this.logger);
        PrismaServiceTest.isSeeded = true;
      } catch (error) {
        this.logger.error(`Prisma db seed failed: ${error.message}`);
        this.logger.error(error);
        throw throwable;
      }
    }

    await this.$queryRaw<Record<string, number>[]>`SELECT 1 + 1 AS test`
      .then((r) => {
        if (r[0].test === 2) {
          this.logger.log(
            `Connection to the database established successfully`,
          );

          return;
        }

        Promise.reject(throwable);
      })
      .catch(() => {
        throw throwable;
      });
  }
}
