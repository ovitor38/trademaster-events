import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';

@Injectable()
export class HealthCheckService {
  constructor(private readonly prismaService: PrismaService) {}

  async execute() {
    try {
      // validate the connection to the database
      // other validations
      return { status: 200, hasError: false };
    } catch (error) {
      return { status: 500, hasError: true, error };
    }
  }
}
