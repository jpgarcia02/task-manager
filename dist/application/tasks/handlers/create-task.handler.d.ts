import { Task } from "../../../domain/tasks/DomainTask";
import { ITaskRepository } from "../../../domain/tasks/ITaskRepository";
import { CreateTaskCommand } from "../commands/create-task.command";
export declare class CreateTaskHandler {
    private readonly iTaskRepository;
    constructor(iTaskRepository: ITaskRepository);
    execute(command: CreateTaskCommand): Promise<Task>;
}
