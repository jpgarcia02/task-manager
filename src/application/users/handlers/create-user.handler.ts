import { Injectable } from '@nestjs/common';
import { CreateUserCommand } from '../commands/create-user.command';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
import { ResponseUtil } from '../../utilities/response.util';
import { User } from '../../../domain/users/DomainUser';

@Injectable()
export class CreateUserHandler {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(command: CreateUserCommand) {
    try {
      // Verificar si ya existe un usuario con ese email
      const existingUser = await this.userRepository.findByEmail(command.email);
      if (existingUser) {
        return ResponseUtil.error('Ya existe un usuario con ese email');
      }

      const user = new User(
        command.name,
        command.email,
        command.password,
        command.role
      );

      const createdUser = await this.userRepository.create(user);
      return ResponseUtil.success(createdUser, 'Usuario creado exitosamente');
    } catch (error) {
      return ResponseUtil.error('Error al crear el usuario: ' + error.message);
    }
  }
}
