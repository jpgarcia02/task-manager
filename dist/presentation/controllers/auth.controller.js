"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const DomainUser_1 = require("../../domain/users/DomainUser");
const jwt_auth_guard_1 = require("../../infrastructure/auth/guards/jwt-auth.guard");
const get_user_decorator_1 = require("../../infrastructure/auth/decorators/get-user.decorator");
const login_handler_1 = require("../../application/auth/handlers/login.handler");
const register_handler_1 = require("../../application/auth/handlers/register.handler");
const login_command_1 = require("../../application/auth/commands/login.command");
const register_command_1 = require("../../application/auth/commands/register.command");
const login_dto_1 = require("../dtos/auth/login.dto");
const register_dto_1 = require("../dtos/auth/register.dto");
let AuthController = class AuthController {
    loginHandler;
    registerHandler;
    constructor(loginHandler, registerHandler) {
        this.loginHandler = loginHandler;
        this.registerHandler = registerHandler;
    }
    async register(registerDto) {
        const command = new register_command_1.RegisterCommand(registerDto.name, registerDto.email, registerDto.password, registerDto.role);
        return this.registerHandler.execute(command);
    }
    async login(loginDto) {
        const command = new login_command_1.LoginCommand(loginDto.email, loginDto.password);
        return this.loginHandler.execute(command);
    }
    getProfile(user) {
        return user;
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_dto_1.RegisterDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Get)('profile'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [DomainUser_1.User]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getProfile", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [login_handler_1.LoginHandler,
        register_handler_1.RegisterHandler])
], AuthController);
//# sourceMappingURL=auth.controller.js.map