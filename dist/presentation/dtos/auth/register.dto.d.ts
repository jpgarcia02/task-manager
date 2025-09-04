import { UserRole } from '../../../domain/users/DomainUser';
export declare class RegisterDto {
    name: string;
    email: string;
    password: string;
    role: UserRole;
}
