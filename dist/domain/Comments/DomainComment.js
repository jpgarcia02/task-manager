"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comment = void 0;
class Comment {
    content;
    taskId;
    userId;
    id;
    createdAt;
    updatedAt;
    constructor(content, taskId, userId) {
        this.content = content;
        this.taskId = taskId;
        this.userId = userId;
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
exports.Comment = Comment;
//# sourceMappingURL=DomainComment.js.map