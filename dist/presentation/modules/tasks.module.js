"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const postgres_service_1 = require("../../infrastructure/postgres-db/postgres.service");
const create_task_handler_1 = require("../../application/tasks/handlers/create-task.handler");
const update_task_handler_1 = require("../../application/tasks/handlers/update-task.handler");
const delete_task_handler_1 = require("../../application/tasks/handlers/delete-task.handler");
const TaskRepository_1 = require("../../infrastructure/postgres-db/repositories/TaskRepository");
const task_controller_1 = require("../controllers/task.controller");
let TasksModule = class TasksModule {
};
exports.TasksModule = TasksModule;
exports.TasksModule = TasksModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        controllers: [task_controller_1.TaskController],
        providers: [
            postgres_service_1.PostgresService,
            TaskRepository_1.TaskRepository,
            create_task_handler_1.CreateTaskHandler,
            update_task_handler_1.UpdateTaskHandler,
            delete_task_handler_1.DeleteTaskHandler,
            {
                provide: 'ITaskRepository',
                useClass: TaskRepository_1.TaskRepository,
            },
        ],
    })
], TasksModule);
//# sourceMappingURL=tasks.module.js.map