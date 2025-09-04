import { User } from '../../domain/users/DomainUser';
import { LoginHandler } from '../../application/auth/handlers/login.handler';
import { RegisterHandler } from '../../application/auth/handlers/register.handler';
import { LoginDto } from '../dtos/auth/login.dto';
import { RegisterDto } from '../dtos/auth/register.dto';
export declare class AuthController {
    private readonly loginHandler;
    private readonly registerHandler;
    constructor(loginHandler: LoginHandler, registerHandler: RegisterHandler);
    register(registerDto: RegisterDto): Promise<import("../../application/utilities/response.dto").ResponseDto<unknown>>;
    login(loginDto: LoginDto): Promise<import("../../application/utilities/response.dto").ResponseDto<unknown>>;
    getProfile(user: User): User;
}
