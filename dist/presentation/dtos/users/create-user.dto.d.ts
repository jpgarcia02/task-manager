import { UserRole } from '../../../domain/users/DomainUser';
export declare class CreateUserDto {
    readonly name: string;
    readonly email: string;
    readonly password: string;
    readonly role?: UserRole;
}
