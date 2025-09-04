import { ITaskRepository } from "src/domain/tasks/ITaskRepository";
import { DeleteTaskCommand } from "../commands/delete-task.command";
export declare class DeleteTaskHandler {
    private readonly iTaskRepository;
    constructor(iTaskRepository: ITaskRepository);
    execute(command: DeleteTaskCommand): Promise<void>;
}
