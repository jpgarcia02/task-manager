import { UserRole } from '../../../domain/users/DomainUser';
export declare class CreateUserCommand {
    readonly name: string;
    readonly email: string;
    readonly password: string;
    readonly role: UserRole;
    constructor(name: string, email: string, password: string, role?: UserRole);
}
