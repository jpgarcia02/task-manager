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
exports.DeleteUserHandler = void 0;
const common_1 = require("@nestjs/common");
const UserRepository_1 = require("../../../infrastructure/postgres-db/repositories/UserRepository");
const response_util_1 = require("../../utilities/response.util");
let DeleteUserHandler = class DeleteUserHandler {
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
            await this.userRepository.delete(command.id);
            return response_util_1.ResponseUtil.success(null, 'Usuario eliminado exitosamente');
        }
        catch (error) {
            return response_util_1.ResponseUtil.error('Error al eliminar el usuario: ' + error.message);
        }
    }
};
exports.DeleteUserHandler = DeleteUserHandler;
exports.DeleteUserHandler = DeleteUserHandler = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UserRepository_1.UserRepository])
], DeleteUserHandler);
//# sourceMappingURL=delete-user.handler.js.map