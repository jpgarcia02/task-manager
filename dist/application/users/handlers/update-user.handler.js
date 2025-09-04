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
exports.UpdateUserHandler = void 0;
const common_1 = require("@nestjs/common");
const UserRepository_1 = require("../../../infrastructure/postgres-db/repositories/UserRepository");
const response_util_1 = require("../../utilities/response.util");
const DomainUser_1 = require("../../../domain/users/DomainUser");
let UpdateUserHandler = class UpdateUserHandler {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(command) {
        try {
            const existingUser = await this.userRepository.findById(command.id);
            if (!existingUser) {
                return response_util_1.ResponseUtil.error('Usuario no encontrado');
            }
            if (command.email && command.email !== existingUser.email) {
                const userWithEmail = await this.userRepository.findByEmail(command.email);
                if (userWithEmail) {
                    return response_util_1.ResponseUtil.error('Ya existe un usuario con ese email');
                }
            }
            const updatedUser = new DomainUser_1.User(command.name || existingUser.name, command.email || existingUser.email, command.password || existingUser.password, command.role || existingUser.role);
            const result = await this.userRepository.update(command.id, updatedUser);
            return response_util_1.ResponseUtil.success(result, 'Usuario actualizado exitosamente');
        }
        catch (error) {
            return response_util_1.ResponseUtil.error('Error al actualizar el usuario: ' + error.message);
        }
    }
};
exports.UpdateUserHandler = UpdateUserHandler;
exports.UpdateUserHandler = UpdateUserHandler = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UserRepository_1.UserRepository])
], UpdateUserHandler);
//# sourceMappingURL=update-user.handler.js.map