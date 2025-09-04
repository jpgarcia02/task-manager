import { CreateUserCommand } from '../commands/create-user.command';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
export declare class CreateUserHandler {
    private readonly userRepository;
    constructor(userRepository: UserRepository);
    execute(command: CreateUserCommand): Promise<import("../../utilities/response.dto").ResponseDto<unknown>>;
}
