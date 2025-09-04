import { LoginCommand } from '../commands/login.command';
import { JwtAuthService } from '../../../infrastructure/auth/services/jwt.service';
export declare class LoginHandler {
    private readonly jwtAuthService;
    constructor(jwtAuthService: JwtAuthService);
    execute(command: LoginCommand): Promise<import("../../utilities/response.dto").ResponseDto<unknown>>;
}
