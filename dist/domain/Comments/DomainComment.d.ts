export declare class Comment {
    content: string;
    taskId: number;
    userId: number;
    id?: number;
    createdAt: Date;
    updatedAt: Date;
    constructor(content: string, taskId: number, userId: number);
    toJSON(): {
        id: number | undefined;
        content: string;
        taskId: number;
        userId: number;
        createdAt: Date;
        updatedAt: Date;
    };
}
