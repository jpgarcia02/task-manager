export class Comment {
  id?: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    public content: string,
    public taskId: number,
    public userId: number,
  ) {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      content: this.content,
      taskId: this.taskId,
      userId: this.userId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
