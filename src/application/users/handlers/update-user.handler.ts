import { Injectable } from '@nestjs/common';
import { UpdateUserCommand } from '../commands/update-user.command';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
import { ResponseUtil } from '../../utilities/response.util';
import { User } from '../../../domain/users/DomainUser';

@Injectable()
export class UpdateUserHandler {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(command: UpdateUserCommand) {
    try {
      // Verificar que el usuario existe
      const existingUser = await this.userRepository.findById(command.id);
      if (!existingUser) {
        return ResponseUtil.error('Usuario no encontrado');
      }

      // Si se está actualizando el email, verificar que no exista otro usuario con ese email
      if (command.email && command.email !== existingUser.email) {
        const userWithEmail = await this.userRepository.findByEmail(command.email);
        if (userWithEmail) {
          return ResponseUtil.error('Ya existe un usuario con ese email');
        }
      }

      // Crear un nuevo objeto de usuario con los campos actualizados
      const updatedUser = new User(
        command.name || existingUser.name,
        command.email || existingUser.email,
        command.password || existingUser.password,
        command.role || existingUser.role
      );

      const result = await this.userRepository.update(command.id, updatedUser);
      return ResponseUtil.success(result, 'Usuario actualizado exitosamente');
    } catch (error) {
      return ResponseUtil.error('Error al actualizar el usuario: ' + error.message);
    }
  }
}
