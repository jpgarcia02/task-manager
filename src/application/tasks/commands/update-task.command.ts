import { TaskStatus } from '../../../domain/tasks/DomainTask';

export class UpdateTaskCommand {
  constructor(
    public readonly id: number,
    public readonly title?: string,
    public readonly description?: string,
    public readonly status?: TaskStatus,
    public readonly userId?: number
  ) {}
}
