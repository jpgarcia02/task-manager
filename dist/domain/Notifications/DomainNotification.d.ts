export declare class Notification {
    title: string;
    message: string;
    type: 'TASK_ASSIGNED' | 'TASK_UPDATED' | 'COMMENT_ADDED' | 'DUE_DATE_APPROACHING';
    userId: number;
    taskId?: number | undefined;
    id?: number;
    createdAt: Date;
    readAt?: Date;
    constructor(title: string, message: string, type: 'TASK_ASSIGNED' | 'TASK_UPDATED' | 'COMMENT_ADDED' | 'DUE_DATE_APPROACHING', userId: number, taskId?: number | undefined);
    toJSON(): {
        id: number | undefined;
        title: string;
        message: string;
        type: "TASK_ASSIGNED" | "TASK_UPDATED" | "COMMENT_ADDED" | "DUE_DATE_APPROACHING";
        userId: number;
        taskId: number | undefined;
        createdAt: Date;
        readAt: Date | undefined;
    };
    markAsRead(): void;
}
