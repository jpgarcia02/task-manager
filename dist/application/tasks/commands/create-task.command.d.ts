import { TaskStatus } from '../../../domain/tasks/DomainTask';
export declare class CreateTaskCommand {
    readonly title: string;
    readonly description: string;
    readonly status?: TaskStatus | undefined;
    readonly userId?: number | undefined;
    constructor(title: string, description: string, status?: TaskStatus | undefined, userId?: number | undefined);
}
