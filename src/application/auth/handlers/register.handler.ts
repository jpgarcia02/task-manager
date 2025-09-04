import { Injectable } from '@nestjs/common';
import { RegisterCommand } from '../commands/register.command';
import { JwtAuthService } from '../../../infrastructure/auth/services/jwt.service';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
import { User, UserRole } from '../../../domain/users/DomainUser';
import { ResponseUtil } from '../../utilities/response.util';

@Injectable()
export class RegisterHandler {
  constructor(
    private readonly jwtAuthService: JwtAuthService,
    private readonly userRepository: UserRepository
  ) {}

  async execute(command: RegisterCommand) {
    try {
      // Verificar si el usuario ya existe
      const existingUser = await this.userRepository.findByEmail(command.email);
      if (existingUser) {
        return ResponseUtil.error('El email ya está registrado');
      }

      // Hash de la contraseña
      const hashedPassword = await this.jwtAuthService.hashPassword(command.password);

      // Crear el usuario
      const user = new User(
        command.name,
        command.email,
        hashedPassword,
        command.role as UserRole
      );

      // Guardar en la base de datos
      const savedUser = await this.userRepository.create(user);

      // Generar token
      const payload = {
        sub: savedUser.id!,
        email: savedUser.email,
        role: savedUser.role
      };

      const token = this.jwtAuthService.generateToken(payload);

      return ResponseUtil.success({
        access_token: token,
        user: savedUser.toJSON()
      });
    } catch (error) {
      return ResponseUtil.error('Error en el registro: ' + error.message);
    }
  }
}
