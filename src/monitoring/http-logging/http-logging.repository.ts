import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/db/prisma/prisma.service';
import { HttpRequestsLoggingMapper } from './mapper/http-requests-logging.mapper';
import { UserMapper } from 'src/modules/users/mapper/user.mapper';
import { HttpRequestLoggingModel } from './models/http-requests-logging.model';

@Injectable()
export class HttpLoggingRepository {
  constructor(private readonly dbPrisma: PrismaService) {}

  async save(model: HttpRequestLoggingModel) {
    const entity = HttpRequestsLoggingMapper.toEntity(model);

    await this.dbPrisma.httpRequestLogging.create({
      data: entity,
    });
  }

  async findByUserId(userId: string): Promise<HttpRequestLoggingModel[]> {
    const results = await this.dbPrisma.httpRequestLogging.findMany({
      where: {
        user_id: userId,
      },
      include: {
        user: true,
      },
    });

    if (!results || results.length === 0) {
      return null;
    }

    return results.map((result) => {
      const user = UserMapper.toModel(result.user);
      return HttpRequestsLoggingMapper.toModel(result, user);
    });
  }

  async findAll(): Promise<HttpRequestLoggingModel[]> {
    const results = await this.dbPrisma.httpRequestLogging.findMany({
      include: { user: true },
    });
    return results.map((result) => {
      const user = UserMapper.toModel(result.user);
      return HttpRequestsLoggingMapper.toModel(result, user);
    });
  }
}
