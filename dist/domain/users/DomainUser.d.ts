export declare enum UserRole {
    ADMIN = "ADMIN",
    USER = "USER",
    MODERATOR = "MODERATOR"
}
export declare class User {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    id?: number | undefined;
    constructor(name: string, email: string, password: string, role?: UserRole, id?: number | undefined);
    toJSON(): {
        id: number | undefined;
        name: string;
        email: string;
        role: UserRole;
    };
}
