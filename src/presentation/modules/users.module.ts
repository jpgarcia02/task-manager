import { Module } from '@nestjs/common';
import { UsersController } from '../controllers/users.controller';
import { UserRepository } from '../../infrastructure/postgres-db/repositories/UserRepository';
import { CreateUserHandler } from '../../application/users/handlers/create-user.handler';
import { UpdateUserHandler } from '../../application/users/handlers/update-user.handler';
import { DeleteUserHandler } from '../../application/users/handlers/delete-user.handler';
import { PostgresService } from '../../infrastructure/postgres-db/postgres.service';

@Module({
  controllers: [UsersController],
  providers: [
    UserRepository,
    CreateUserHandler,
    UpdateUserHandler,
    DeleteUserHandler,
    PostgresService
  ],
  exports: [UserRepository]
})
export class UsersModule {}
