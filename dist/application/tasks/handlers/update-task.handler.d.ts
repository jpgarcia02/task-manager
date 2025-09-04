import { ITaskRepository } from "src/domain/tasks/ITaskRepository";
import { Task } from "src/domain/tasks/DomainTask";
import { UpdateTaskCommand } from "../commands/update-task.command";
export declare class UpdateTaskHandler {
    private readonly iTaskRepository;
    constructor(iTaskRepository: ITaskRepository);
    execute(command: UpdateTaskCommand): Promise<Task | null>;
}
