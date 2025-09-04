import { TaskRepository } from "../../infrastructure/postgres-db/repositories/TaskRepository";
import { CreateTaskHandler } from "../../application/tasks/handlers/create-task.handler";
import { UpdateTaskHandler } from "../../application/tasks/handlers/update-task.handler";
import { DeleteTaskHandler } from "../../application/tasks/handlers/delete-task.handler";
import { CreateTaskDto } from "../dtos/tasks/create-task.dto";
import { TaskQueryDto } from "../dtos/tasks/task-query.dto";
import { UpdateTaskDto } from "../dtos/tasks/update-task.dto";
import { User } from "src/domain/users/DomainUser";
export declare class TaskController {
    private readonly taskRepository;
    private readonly createHandler;
    private readonly updateHandler;
    private readonly deleteHandler;
    constructor(taskRepository: TaskRepository, createHandler: CreateTaskHandler, updateHandler: UpdateTaskHandler, deleteHandler: DeleteTaskHandler);
    createTask(createTaskDto: CreateTaskDto, user: User): Promise<import("../../domain/tasks/DomainTask").Task>;
    findAll(queryDto: TaskQueryDto): Promise<{
        data: import("../../domain/tasks/DomainTask").Task[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getMyTasks(user: User, queryDto: TaskQueryDto): Promise<{
        data: import("../../domain/tasks/DomainTask").Task[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findById(id: string): Promise<import("../../domain/tasks/DomainTask").Task>;
    updateTask(id: string, updateTaskDto: UpdateTaskDto, user: User): Promise<import("../../domain/tasks/DomainTask").Task | null>;
    deleteTask(id: string, user: User): Promise<void>;
}
