import { DomainAuth } from './DomainAuth';
import { User } from '../users/DomainUser';
export interface IAuthRepository {
    validateUser(email: string, password: string): Promise<User | null>;
    generateToken(auth: DomainAuth): string;
    validateToken(token: string): Promise<DomainAuth | null>;
    hashPassword(password: string): Promise<string>;
}
