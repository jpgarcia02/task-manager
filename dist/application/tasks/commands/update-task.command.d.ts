import { TaskStatus } from '../../../domain/tasks/DomainTask';
export declare class UpdateTaskCommand {
    readonly id: number;
    readonly title?: string | undefined;
    readonly description?: string | undefined;
    readonly status?: TaskStatus | undefined;
    readonly userId?: number | undefined;
    constructor(id: number, title?: string | undefined, description?: string | undefined, status?: TaskStatus | undefined, userId?: number | undefined);
}
