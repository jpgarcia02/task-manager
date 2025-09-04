import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IAuthRepository } from '../../../domain/auth/IAuthRepository';
import { DomainAuth } from '../../../domain/auth/DomainAuth';
import { User } from '../../../domain/users/DomainUser';

import * as bcrypt from 'bcrypt';
import { UserRepository } from './UserRepository';

@Injectable()
export class AuthRepository implements IAuthRepository {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository 
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) return null;

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return null;

    return user;
  }

  generateToken(auth: DomainAuth): string {
    const payload = auth.toJSON();
    return this.jwtService.sign(payload);
  }

  async validateToken(token: string): Promise<DomainAuth | null> {
    try {
      const payload = this.jwtService.verify(token);
      return new DomainAuth(
        payload.userId,
        payload.email,
        payload.role
      );
    } catch {
      return null;
    }
  }

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(password, salt);
  }
}
