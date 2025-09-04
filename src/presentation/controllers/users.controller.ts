import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, Query } from '@nestjs/common';
import { CreateUserHandler } from '../../application/users/handlers/create-user.handler';
import { UpdateUserHandler } from '../../application/users/handlers/update-user.handler';
import { DeleteUserHandler } from '../../application/users/handlers/delete-user.handler';
import { CreateUserDto } from '../dtos/users/create-user.dto';
import { UpdateUserDto } from '../dtos/users/update-user.dto';
import { CreateUserCommand } from '../../application/users/commands/create-user.command';
import { UpdateUserCommand } from '../../application/users/commands/update-user.command';
import { DeleteUserCommand } from '../../application/users/commands/delete-user.command';
import { UserRepository } from '../../infrastructure/postgres-db/repositories/UserRepository';
import { ResponseUtil } from '../../application/utilities/response.util';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserHandler: CreateUserHandler,
    private readonly updateUserHandler: UpdateUserHandler,
    private readonly deleteUserHandler: DeleteUserHandler,
    private readonly userRepository: UserRepository
  ) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    const command = new CreateUserCommand(
      createUserDto.name,
      createUserDto.email,
      createUserDto.password,
      createUserDto.role
    );
    return this.createUserHandler.execute(command);
  }

    @Get()
    async findAll(
      @Query('page') page?: number,
      @Query('limit') limit?: number
    ) {
      const pageNum = page ? Number(page) : undefined;
      const limitNum = limit ? Number(limit) : undefined;
      
      const result = await this.userRepository.findAll(pageNum, limitNum);
      return ResponseUtil.success(result);
    }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return ResponseUtil.error('Usuario no encontrado');
    }
    return ResponseUtil.success(user);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto
  ) {
    const command = new UpdateUserCommand(
      id,
      updateUserDto.name,
      updateUserDto.email,
      updateUserDto.password,
      updateUserDto.role
    );
    return this.updateUserHandler.execute(command);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const command = new DeleteUserCommand(id);
    return this.deleteUserHandler.execute(command);
  }
}
