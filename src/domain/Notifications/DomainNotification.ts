export class Notification {
  id?: number;
  createdAt: Date;
  readAt?: Date;

  constructor(
    public title: string,
    public message: string,
    public type: 'TASK_ASSIGNED' | 'TASK_UPDATED' | 'COMMENT_ADDED' | 'DUE_DATE_APPROACHING',
    public userId: number,
    public taskId?: number
  ) {
    this.createdAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      message: this.message,
      type: this.type,
      userId: this.userId,
      taskId: this.taskId,
      createdAt: this.createdAt,
      readAt: this.readAt
    };
  }

  markAsRead() {
    this.readAt = new Date();
  }
}
