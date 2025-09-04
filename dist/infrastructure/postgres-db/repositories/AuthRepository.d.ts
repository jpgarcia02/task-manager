import { JwtService } from '@nestjs/jwt';
import { IAuthRepository } from '../../../domain/auth/IAuthRepository';
import { DomainAuth } from '../../../domain/auth/DomainAuth';
import { User } from '../../../domain/users/DomainUser';
import { UserRepository } from './UserRepository';
export declare class AuthRepository implements IAuthRepository {
    private readonly jwtService;
    private readonly userRepository;
    constructor(jwtService: JwtService, userRepository: UserRepository);
    validateUser(email: string, password: string): Promise<User | null>;
    generateToken(auth: DomainAuth): string;
    validateToken(token: string): Promise<DomainAuth | null>;
    hashPassword(password: string): Promise<string>;
}
