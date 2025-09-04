import { TaskStatus } from '../../../domain/tasks/DomainTask';
export declare class UpdateTaskDto {
    title?: string;
    description?: string;
    status?: TaskStatus;
}
