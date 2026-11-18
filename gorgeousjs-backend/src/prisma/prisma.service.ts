import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PrismaService implements OnModuleInit {
  private prisma: any;

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    try {
      // Use require instead of import to avoid module resolution issues
      const { PrismaClient } = require('@prisma/client');
      
      // Set the database URL as an environment variable
      process.env.DATABASE_URL = this.configService.get<string>('DATABASE_URL');
      
      // Create Prisma client with basic configuration
      this.prisma = new PrismaClient({
        log: ['query'],
      });
      
      await this.prisma.$connect();
    } catch (error) {
      console.error('Error connecting to the database:', error);
    }
  }

  // Proxy all Prisma client methods
  get user() {
    return this.prisma.user;
  }

  get company() {
    return this.prisma.company;
  }

  get boardJob() {
    return this.prisma.boardJob;
  }

  get skill() {
    return this.prisma.skill;
  }

  get submission() {
    return this.prisma.submission;
  }

  get profile() {
    return this.prisma.profile;
  }

  get $connect() {
    return this.prisma.$connect;
  }

  get $disconnect() {
    return this.prisma.$disconnect;
  }

  get $executeRaw() {
    return this.prisma.$executeRaw;
  }
}