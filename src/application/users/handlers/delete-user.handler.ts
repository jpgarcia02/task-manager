import { Injectable } from '@nestjs/common';
import { DeleteUserCommand } from '../commands/delete-user.command';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
import { ResponseUtil } from '../../utilities/response.util';

@Injectable()
export class DeleteUserHandler {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(command: DeleteUserCommand) {
    try {
      // Verificar que el usuario existe antes de eliminarlo
      const existingUser = await this.userRepository.findById(command.id);
      if (!existingUser) {
        return ResponseUtil.error('Usuario no encontrado');
      }

      await this.userRepository.delete(command.id);
      return ResponseUtil.success(null, 'Usuario eliminado exitosamente');
    } catch (error) {
      return ResponseUtil.error('Error al eliminar el usuario: ' + error.message);
    }
  }
}
