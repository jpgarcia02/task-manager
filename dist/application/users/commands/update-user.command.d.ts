import { UserRole } from '../../../domain/users/DomainUser';
export declare class UpdateUserCommand {
    readonly id: number;
    readonly name?: string | undefined;
    readonly email?: string | undefined;
    readonly password?: string | undefined;
    readonly role?: UserRole | undefined;
    constructor(id: number, name?: string | undefined, email?: string | undefined, password?: string | undefined, role?: UserRole | undefined);
}
