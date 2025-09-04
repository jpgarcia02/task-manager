export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  REVIEW = 'REVIEW',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export class Task {
  id?: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    public title: string,
    public description: string,
    public status: TaskStatus = TaskStatus.PENDING,
    public userId?: number,   // 👈 dueño de la tarea
  ) {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  update(data: Partial<Task>) {
    Object.assign(this, data);
    this.updatedAt = new Date();
  }
}
