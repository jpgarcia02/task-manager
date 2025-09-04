import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { LoginCommand } from '../commands/login.command';
import { JwtAuthService } from '../../../infrastructure/auth/services/jwt.service';
import { JwtPayload } from '../../../domain/auth/entities/JwtPayload';
import { ResponseUtil } from '../../utilities/response.util';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class LoginHandler {
  constructor(private readonly jwtAuthService: JwtAuthService) {}

  async execute(command: LoginCommand) {
    try {
      const user = await this.jwtAuthService.validateUser(
        command.email,
        command.password
      );

      if (!user) {
        // mejor devolver error coherente
        return ResponseUtil.error('Credenciales inválidas');
      }

      // Asegurarnos que sub sea number (o string consistente con findById)
      const sub = typeof user.id === 'string' ? parseInt(user.id, 10) : user.id;

      const payload: JwtPayload = {
        sub: sub!,
        email: user.email,
        role: user.role
      };

      const token = this.jwtAuthService.generateToken(payload);

      // DEBUG: decodificar localmente para comprobar el payload que estás firmando
      try {
        const decoded = jwt.decode(token);
        console.log('LoginHandler -> token decoded payload:', decoded);
      } catch (e) {
        console.warn('No se pudo decodificar token localmente', e);
      }

      return ResponseUtil.success({
        access_token: token,
        user: user.toJSON()
      });
    } catch (error) {
      console.error('LoginHandler error:', error);
      return ResponseUtil.error('Error de autenticación: ' + (error?.message || error));
    }
  }
}
