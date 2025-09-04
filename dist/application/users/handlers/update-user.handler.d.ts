import { UpdateUserCommand } from '../commands/update-user.command';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
export declare class UpdateUserHandler {
    private readonly userRepository;
    constructor(userRepository: UserRepository);
    execute(command: UpdateUserCommand): Promise<import("../../utilities/response.dto").ResponseDto<unknown>>;
}
