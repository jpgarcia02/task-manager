import { User } from '../../users/DomainUser';
import { JwtPayload } from '../entities/JwtPayload';
export interface IAuthService {
    validateUser(email: string, password: string): Promise<User | null>;
    generateToken(payload: JwtPayload): string;
    hashPassword(password: string): Promise<string>;
    comparePasswords(plainText: string, hashedPassword: string): Promise<boolean>;
}
