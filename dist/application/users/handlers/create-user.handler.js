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
exports.CreateUserHandler = void 0;
const common_1 = require("@nestjs/common");
const UserRepository_1 = require("../../../infrastructure/postgres-db/repositories/UserRepository");
const response_util_1 = require("../../utilities/response.util");
const DomainUser_1 = require("../../../domain/users/DomainUser");
let CreateUserHandler = class CreateUserHandler {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(command) {
        try {
            const existingUser = await this.userRepository.findByEmail(command.email);
            if (existingUser) {
                return response_util_1.ResponseUtil.error('Ya existe un usuario con ese email');
            }
            const user = new DomainUser_1.User(command.name, command.email, command.password, command.role);
            const createdUser = await this.userRepository.create(user);
            return response_util_1.ResponseUtil.success(createdUser, 'Usuario creado exitosamente');
        }
        catch (error) {
            return response_util_1.ResponseUtil.error('Error al crear el usuario: ' + error.message);
        }
    }
};
exports.CreateUserHandler = CreateUserHandler;
exports.CreateUserHandler = CreateUserHandler = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UserRepository_1.UserRepository])
], CreateUserHandler);
//# sourceMappingURL=create-user.handler.js.map