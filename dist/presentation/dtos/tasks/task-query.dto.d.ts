import { TaskStatus } from '../../../domain/tasks/DomainTask';
export declare class TaskQueryDto {
    status?: TaskStatus;
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    order?: 'ASC' | 'DESC';
}
