import { JwtService as NestJwtService } from '@nestjs/jwt';
import { IAuthService } from '../../../domain/auth/interfaces/IAuthService';
import { User } from '../../../domain/users/DomainUser';
import { JwtPayload } from '../../../domain/auth/entities/JwtPayload';
import { UserRepository } from '../../postgres-db/repositories/UserRepository';
export declare class JwtAuthService implements IAuthService {
    private readonly jwtService;
    private readonly userRepository;
    constructor(jwtService: NestJwtService, userRepository: UserRepository);
    validateUser(email: string, password: string): Promise<User | null>;
    generateToken(payload: JwtPayload): string;
    hashPassword(password: string): Promise<string>;
    comparePasswords(plainText: string, hashedPassword: string): Promise<boolean>;
}
