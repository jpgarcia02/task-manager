import { Task, TaskStatus } from "../../../domain/tasks/DomainTask";
import { ITaskRepository } from "../../../domain/tasks/ITaskRepository";
import { PostgresService } from "../postgres.service";
interface TaskFilters {
    status?: TaskStatus;
    search?: string;
    userId?: number;
    skip?: number;
    limit?: number;
    sortBy?: string;
    order?: 'ASC' | 'DESC';
}
export declare class TaskRepository implements ITaskRepository {
    private readonly db;
    constructor(db: PostgresService);
    create(task: Task): Promise<Task>;
    findById(id: number): Promise<Task | null>;
    findAllWithFilters(filters: TaskFilters): Promise<[Task[], number]>;
    update(task: Task): Promise<Task>;
    delete(id: number): Promise<void>;
    private mapTaskFromDb;
}
export {};
