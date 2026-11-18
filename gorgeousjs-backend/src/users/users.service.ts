import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
        updated_at: true,
      },
    });
  }

  async findById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        summary: true,
        skills: true,
        phone_number: true,
        address: true,
        education: true,
        created_at: true,
        updated_at: true,
      },
    });
  }

  async updateProfile(id: number, data: any) {
    return this.prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        summary: true,
        skills: true,
        phone_number: true,
        address: true,
        education: true,
        created_at: true,
        updated_at: true,
      },
    });
  }
}