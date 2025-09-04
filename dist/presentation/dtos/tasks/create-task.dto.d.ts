import { TaskStatus } from '../../../domain/tasks/DomainTask';
export declare class CreateTaskDto {
    title: string;
    description: string;
    status?: TaskStatus;
}
