import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { JwtPayload } from '../../../domain/auth/entities/JwtPayload';
import { UserRepository } from '../../postgres-db/repositories/UserRepository';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly configService: ConfigService,
  ) {
    const secret = configService.get<string>('JWT_SECRET') || 'Yp3x9A7vB2kLmN4qR8sTz1UfGh6JdPwX';
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });

    // DEBUG: quitar luego
    console.log('[JwtStrategy] JWT_SECRET length:', secret ? secret.length : 'undefined');
  }

  async validate(payload: JwtPayload) {
    console.log('[JwtStrategy] payload recibidO:', payload);

    const id = typeof payload.sub === 'string' ? parseInt(payload.sub, 10) : payload.sub;

    if (!id && id !== 0) {
      console.warn('[JwtStrategy] sub inválido en payload:', payload.sub);
      throw new UnauthorizedException('Token inválido: sub ausente');
    }

    const user = await this.userRepository.findById(id);
    if (!user) {
      console.warn('[JwtStrategy] usuario no encontrado para id:', id);
      throw new UnauthorizedException();
    }

    return user;
  }
}
