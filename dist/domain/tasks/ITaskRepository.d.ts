import { Task } from './DomainTask';
export interface TaskFilters {
    status?: string;
    search?: string;
    userId?: number;
    skip?: number;
    limit?: number;
    sortBy?: string;
    order?: 'ASC' | 'DESC';
}
export interface ITaskRepository {
    create(task: Task): Promise<Task>;
    findById(id: number): Promise<Task | null>;
    findAllWithFilters(filters: TaskFilters): Promise<[Task[], number]>;
    update(task: Task): Promise<Task>;
    delete(id: number): Promise<void>;
}
