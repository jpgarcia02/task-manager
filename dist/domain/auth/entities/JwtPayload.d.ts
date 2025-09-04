import { UserRole } from '../../users/DomainUser';
export interface JwtPayload {
    sub: number;
    email: string;
    role: UserRole;
}
