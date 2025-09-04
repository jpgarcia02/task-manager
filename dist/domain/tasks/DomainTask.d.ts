export declare enum TaskStatus {
    PENDING = "PENDING",
    IN_PROGRESS = "IN_PROGRESS",
    REVIEW = "REVIEW",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}
export declare class Task {
    title: string;
    description: string;
    status: TaskStatus;
    userId?: number | undefined;
    id?: number;
    createdAt: Date;
    updatedAt: Date;
    constructor(title: string, description: string, status?: TaskStatus, userId?: number | undefined);
    update(data: Partial<Task>): void;
}
