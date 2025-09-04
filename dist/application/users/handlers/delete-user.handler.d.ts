import { DeleteUserCommand } from '../commands/delete-user.command';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
export declare class DeleteUserHandler {
    private readonly userRepository;
    constructor(userRepository: UserRepository);
    execute(command: DeleteUserCommand): Promise<import("../../utilities/response.dto").ResponseDto<unknown>>;
}
