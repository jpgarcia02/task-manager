import { CreateUserHandler } from '../../application/users/handlers/create-user.handler';
import { UpdateUserHandler } from '../../application/users/handlers/update-user.handler';
import { DeleteUserHandler } from '../../application/users/handlers/delete-user.handler';
import { CreateUserDto } from '../dtos/users/create-user.dto';
import { UpdateUserDto } from '../dtos/users/update-user.dto';
import { UserRepository } from '../../infrastructure/postgres-db/repositories/UserRepository';
export declare class UsersController {
    private readonly createUserHandler;
    private readonly updateUserHandler;
    private readonly deleteUserHandler;
    private readonly userRepository;
    constructor(createUserHandler: CreateUserHandler, updateUserHandler: UpdateUserHandler, deleteUserHandler: DeleteUserHandler, userRepository: UserRepository);
    create(createUserDto: CreateUserDto): Promise<import("../../application/utilities/response.dto").ResponseDto<unknown>>;
    findAll(page?: number, limit?: number): Promise<import("../../application/utilities/response.dto").ResponseDto<import("../../application/utilities/paginated.dto").PaginatedDto<import("../../domain/users/DomainUser").User>>>;
    findOne(id: number): Promise<import("../../application/utilities/response.dto").ResponseDto<unknown>>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<import("../../application/utilities/response.dto").ResponseDto<unknown>>;
    remove(id: number): Promise<import("../../application/utilities/response.dto").ResponseDto<unknown>>;
}
