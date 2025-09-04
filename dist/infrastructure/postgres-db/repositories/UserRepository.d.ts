import { IUserRepository } from "src/domain/users/IUserRepository";
import { User } from "src/domain/users/DomainUser";
import { PostgresService } from "../postgres.service";
import { PaginatedDto } from "src/application/utilities/paginated.dto";
export declare class UserRepository implements IUserRepository {
    private readonly db;
    constructor(db: PostgresService);
    create(user: User): Promise<User>;
    findAll(page?: number, limit?: number): Promise<PaginatedDto<User>>;
    findById(id: number): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    update(id: number, user: User): Promise<User>;
    delete(id: number): Promise<void>;
}
