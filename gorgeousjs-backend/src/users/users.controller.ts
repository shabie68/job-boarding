import { Controller, Get, Param, Put, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: number) {
    return this.usersService.findById(id);
  }

  @Put(':id')
  async updateProfile(
    @Param('id') id: number,
    @Body() updateUserDto: any,
  ) {
    return this.usersService.updateProfile(id, updateUserDto);
  }
}