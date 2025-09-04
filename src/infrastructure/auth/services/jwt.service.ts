import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { IAuthService } from '../../../domain/auth/interfaces/IAuthService';
import { User } from '../../../domain/users/DomainUser';
import { JwtPayload } from '../../../domain/auth/entities/JwtPayload';
import { UserRepository } from '../../postgres-db/repositories/UserRepository';
import * as bcrypt from 'bcrypt';

@Injectable()
export class JwtAuthService implements IAuthService {
  constructor(
    private readonly jwtService: NestJwtService,
    private readonly userRepository: UserRepository,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findByEmail(email);
    if (user && await this.comparePasswords(password, user.password)) {
      return user;
    }
    return null;
  }

  generateToken(payload: JwtPayload): string {
    return this.jwtService.sign(payload);
  }

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(password, salt);
  }

  async comparePasswords(plainText: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainText, hashedPassword);
  }
}
