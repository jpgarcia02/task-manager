import { TaskStatus } from '../../../domain/tasks/DomainTask';

export class CreateTaskCommand {
  constructor(
    public readonly title: string,
    public readonly description: string,
    public readonly status?: TaskStatus,
    public readonly userId?: number
  ) {}
}
