import { UserRole } from '../users/DomainUser';
export declare class DomainAuth {
    readonly userId: number;
    readonly email: string;
    readonly role: UserRole;
    constructor(userId: number, email: string, role: UserRole);
    toJSON(): {
        userId: number;
        email: string;
        role: UserRole;
    };
}
