import { PaginatedDto } from "src/application/utilities/paginated.dto";
import { User } from "./DomainUser";
export interface IUserRepository {
    create(user: User): Promise<User>;
    findAll(page?: number, limit?: number): Promise<User[] | PaginatedDto<User>>;
    findById(id: number): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    update(id: number, user: User): Promise<User>;
    delete(id: number): Promise<void>;
}
