import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthController } from '../controllers/auth.controller';
import { LoginHandler } from '../../application/auth/handlers/login.handler';
import { RegisterHandler } from '../../application/auth/handlers/register.handler';
import { JwtAuthService } from '../../infrastructure/auth/services/jwt.service';
import { JwtStrategy } from '../../infrastructure/auth/strategies/jwt.strategy';
import { UserRepository } from '../../infrastructure/postgres-db/repositories/UserRepository';
import { PostgresService } from '../../infrastructure/postgres-db/postgres.service';

@Module({
  imports: [
    // 👇 ConfigModule para leer variables de entorno
    ConfigModule.forRoot({isGlobal: true}),

    // 👇 Passport con estrategia por defecto "jwt"
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // 👇 JwtModule con configuración asíncrona
    JwtModule.registerAsync({
      imports: [ConfigModule], // necesario para usar ConfigService
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') || 'Yp3x9A7vB2kLmN4qR8sTz1UfGh6JdPwX',
        signOptions: { 
          expiresIn: config.get<string>('JWT_EXPIRATION') || '1h',
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    LoginHandler,
    RegisterHandler,
    JwtAuthService,
    JwtStrategy,
    UserRepository,
    PostgresService,
  ],
  exports: [
    JwtAuthService,
    PassportModule,
    JwtModule, // 👈 exportamos también el JwtModule por si otros lo usan
  ],
})
export class AuthModule {}
