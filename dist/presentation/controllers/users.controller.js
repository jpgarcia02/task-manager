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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const create_user_handler_1 = require("../../application/users/handlers/create-user.handler");
const update_user_handler_1 = require("../../application/users/handlers/update-user.handler");
const delete_user_handler_1 = require("../../application/users/handlers/delete-user.handler");
const create_user_dto_1 = require("../dtos/users/create-user.dto");
const update_user_dto_1 = require("../dtos/users/update-user.dto");
const create_user_command_1 = require("../../application/users/commands/create-user.command");
const update_user_command_1 = require("../../application/users/commands/update-user.command");
const delete_user_command_1 = require("../../application/users/commands/delete-user.command");
const UserRepository_1 = require("../../infrastructure/postgres-db/repositories/UserRepository");
const response_util_1 = require("../../application/utilities/response.util");
let UsersController = class UsersController {
    createUserHandler;
    updateUserHandler;
    deleteUserHandler;
    userRepository;
    constructor(createUserHandler, updateUserHandler, deleteUserHandler, userRepository) {
        this.createUserHandler = createUserHandler;
        this.updateUserHandler = updateUserHandler;
        this.deleteUserHandler = deleteUserHandler;
        this.userRepository = userRepository;
    }
    async create(createUserDto) {
        const command = new create_user_command_1.CreateUserCommand(createUserDto.name, createUserDto.email, createUserDto.password, createUserDto.role);
        return this.createUserHandler.execute(command);
    }
    async findAll(page, limit) {
        const pageNum = page ? Number(page) : undefined;
        const limitNum = limit ? Number(limit) : undefined;
        const result = await this.userRepository.findAll(pageNum, limitNum);
        return response_util_1.ResponseUtil.success(result);
    }
    async findOne(id) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            return response_util_1.ResponseUtil.error('Usuario no encontrado');
        }
        return response_util_1.ResponseUtil.success(user);
    }
    async update(id, updateUserDto) {
        const command = new update_user_command_1.UpdateUserCommand(id, updateUserDto.name, updateUserDto.email, updateUserDto.password, updateUserDto.role);
        return this.updateUserHandler.execute(command);
    }
    async remove(id) {
        const command = new delete_user_command_1.DeleteUserCommand(id);
        return this.deleteUserHandler.execute(command);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_user_dto_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "remove", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [create_user_handler_1.CreateUserHandler,
        update_user_handler_1.UpdateUserHandler,
        delete_user_handler_1.DeleteUserHandler,
        UserRepository_1.UserRepository])
], UsersController);
//# sourceMappingURL=users.controller.js.map