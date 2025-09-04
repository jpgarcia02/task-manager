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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterHandler = void 0;
const common_1 = require("@nestjs/common");
const jwt_service_1 = require("../../../infrastructure/auth/services/jwt.service");
const UserRepository_1 = require("../../../infrastructure/postgres-db/repositories/UserRepository");
const DomainUser_1 = require("../../../domain/users/DomainUser");
const response_util_1 = require("../../utilities/response.util");
let RegisterHandler = class RegisterHandler {
    jwtAuthService;
    userRepository;
    constructor(jwtAuthService, userRepository) {
        this.jwtAuthService = jwtAuthService;
        this.userRepository = userRepository;
    }
    async execute(command) {
        try {
            const existingUser = await this.userRepository.findByEmail(command.email);
            if (existingUser) {
                return response_util_1.ResponseUtil.error('El email ya está registrado');
            }
            const hashedPassword = await this.jwtAuthService.hashPassword(command.password);
            const user = new DomainUser_1.User(command.name, command.email, hashedPassword, command.role);
            const savedUser = await this.userRepository.create(user);
            const payload = {
                sub: savedUser.id,
                email: savedUser.email,
                role: savedUser.role
            };
            const token = this.jwtAuthService.generateToken(payload);
            return response_util_1.ResponseUtil.success({
                access_token: token,
                user: savedUser.toJSON()
            });
        }
        catch (error) {
            return response_util_1.ResponseUtil.error('Error en el registro: ' + error.message);
        }
    }
};
exports.RegisterHandler = RegisterHandler;
exports.RegisterHandler = RegisterHandler = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_service_1.JwtAuthService,
        UserRepository_1.UserRepository])
], RegisterHandler);
//# sourceMappingURL=register.handler.js.map