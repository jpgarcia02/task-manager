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
exports.TaskController = void 0;
const common_1 = require("@nestjs/common");
const TaskRepository_1 = require("../../infrastructure/postgres-db/repositories/TaskRepository");
const jwt_auth_guard_1 = require("../../infrastructure/auth/guards/jwt-auth.guard");
const get_user_decorator_1 = require("../../infrastructure/auth/decorators/get-user.decorator");
const create_task_handler_1 = require("../../application/tasks/handlers/create-task.handler");
const update_task_handler_1 = require("../../application/tasks/handlers/update-task.handler");
const delete_task_handler_1 = require("../../application/tasks/handlers/delete-task.handler");
const create_task_command_1 = require("../../application/tasks/commands/create-task.command");
const update_task_command_1 = require("../../application/tasks/commands/update-task.command");
const delete_task_command_1 = require("../../application/tasks/commands/delete-task.command");
const create_task_dto_1 = require("../dtos/tasks/create-task.dto");
const task_query_dto_1 = require("../dtos/tasks/task-query.dto");
const update_task_dto_1 = require("../dtos/tasks/update-task.dto");
const DomainUser_1 = require("../../domain/users/DomainUser");
let TaskController = class TaskController {
    taskRepository;
    createHandler;
    updateHandler;
    deleteHandler;
    constructor(taskRepository, createHandler, updateHandler, deleteHandler) {
        this.taskRepository = taskRepository;
        this.createHandler = createHandler;
        this.updateHandler = updateHandler;
        this.deleteHandler = deleteHandler;
    }
    async createTask(createTaskDto, user) {
        const command = new create_task_command_1.CreateTaskCommand(createTaskDto.title, createTaskDto.description, createTaskDto.status, user.id);
        return this.createHandler.execute(command);
    }
    async findAll(queryDto) {
        const { page = 1, limit = 10, ...filters } = queryDto;
        const skip = (page - 1) * limit;
        const [tasks, total] = await this.taskRepository.findAllWithFilters({
            ...filters,
            skip,
            limit
        });
        return {
            data: tasks,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
    async getMyTasks(user, queryDto) {
        const { page = 1, limit = 10, ...filters } = queryDto;
        const skip = (page - 1) * limit;
        const [tasks, total] = await this.taskRepository.findAllWithFilters({
            ...filters,
            userId: user.id,
            skip,
            limit
        });
        return {
            data: tasks,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
    async findById(id) {
        const task = await this.taskRepository.findById(Number(id));
        if (!task) {
            throw new common_1.NotFoundException('Tarea no encontrada');
        }
        return task;
    }
    async updateTask(id, updateTaskDto, user) {
        const command = new update_task_command_1.UpdateTaskCommand(Number(id), updateTaskDto.title, updateTaskDto.description, updateTaskDto.status, user.id);
        return this.updateHandler.execute(command);
    }
    async deleteTask(id, user) {
        const command = new delete_task_command_1.DeleteTaskCommand(Number(id), user.id);
        return this.deleteHandler.execute(command);
    }
};
exports.TaskController = TaskController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_task_dto_1.CreateTaskDto,
        DomainUser_1.User]),
    __metadata("design:returntype", Promise)
], TaskController.prototype, "createTask", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [task_query_dto_1.TaskQueryDto]),
    __metadata("design:returntype", Promise)
], TaskController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('my-tasks'),
    __param(0, (0, get_user_decorator_1.GetUser)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [DomainUser_1.User,
        task_query_dto_1.TaskQueryDto]),
    __metadata("design:returntype", Promise)
], TaskController.prototype, "getMyTasks", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TaskController.prototype, "findById", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_task_dto_1.UpdateTaskDto,
        DomainUser_1.User]),
    __metadata("design:returntype", Promise)
], TaskController.prototype, "updateTask", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, DomainUser_1.User]),
    __metadata("design:returntype", Promise)
], TaskController.prototype, "deleteTask", null);
exports.TaskController = TaskController = __decorate([
    (0, common_1.Controller)('tasks'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [TaskRepository_1.TaskRepository,
        create_task_handler_1.CreateTaskHandler,
        update_task_handler_1.UpdateTaskHandler,
        delete_task_handler_1.DeleteTaskHandler])
], TaskController);
//# sourceMappingURL=task.controller.js.map