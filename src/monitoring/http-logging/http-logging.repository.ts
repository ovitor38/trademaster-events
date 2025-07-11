import { Injectable } from '@nestjs/common';
import { HttpRequestsLogging as HttpRequestsLoggingEntity } from './entities/http-requests-logging.entity';
import { PrismaService } from 'src/db/prisma/prisma.service';

@Injectable()
export class HttpLoggingRepository {
  constructor(private readonly dbPrisma: PrismaService) {}

  async save(entity: HttpRequestsLoggingEntity) {
    await this.dbPrisma.$executeRaw`
      INSERT INTO http_requests_logging (
        id
        ,ip
        ,method
        ,path
        ,url
        ,body
        ,authorization
        ,user_id
      ) VALUES (
        ${entity.id}
        ,${entity.ip}
        ,${entity.method}
        ,${entity.path}
        ,${entity.url}
        ,${entity.body}
        ,${entity.authorization}
        ,${entity.user_id}
      );
    `;
  }

  async findByUserId(userId: string): Promise<HttpRequestsLoggingEntity[]> {
    const result = await this.dbPrisma.$queryRaw<HttpRequestsLoggingEntity[]>`
      SELECT 
        id
        ,ip
        ,method
        ,path
        ,url
        ,body
        ,authorization
        ,user_id
      FROM http_requests_logging
      WHERE user_id = ${userId};
    `;

    return result.map(
      (row) =>
        new HttpRequestsLoggingEntity(
          row.id,
          row.ip,
          row.method,
          row.path,
          row.url,
          row.body,
          row.authorization,
          row.user_id,
        ),
    );
  }

  async findAll(): Promise<HttpRequestsLoggingEntity[]> {
    const result = await this.dbPrisma.$queryRaw<HttpRequestsLoggingEntity[]>`
      SELECT 
        id
        ,ip
        ,method
        ,path
        ,url
        ,body
        ,authorization
        ,user_id
      FROM http_requests_logging;
    `;

    return result.map(
      (row) =>
        new HttpRequestsLoggingEntity(
          row.id,
          row.ip,
          row.method,
          row.path,
          row.url,
          row.body,
          row.authorization,
          row.user_id,
        ),
    );
  }
}
