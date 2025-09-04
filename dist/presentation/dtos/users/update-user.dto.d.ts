import { UserRole } from '../../../domain/users/DomainUser';
export declare class UpdateUserDto {
    readonly name?: string;
    readonly email?: string;
    readonly password?: string;
    readonly role?: UserRole;
}
