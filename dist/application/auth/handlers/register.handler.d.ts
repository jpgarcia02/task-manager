import { RegisterCommand } from '../commands/register.command';
import { JwtAuthService } from '../../../infrastructure/auth/services/jwt.service';
import { UserRepository } from '../../../infrastructure/postgres-db/repositories/UserRepository';
export declare class RegisterHandler {
    private readonly jwtAuthService;
    private readonly userRepository;
    constructor(jwtAuthService: JwtAuthService, userRepository: UserRepository);
    execute(command: RegisterCommand): Promise<import("../../utilities/response.dto").ResponseDto<unknown>>;
}
