"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notification = void 0;
class Notification {
    title;
    message;
    type;
    userId;
    taskId;
    id;
    createdAt;
    readAt;
    constructor(title, message, type, userId, taskId) {
        this.title = title;
        this.message = message;
        this.type = type;
        this.userId = userId;
        this.taskId = taskId;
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
exports.Notification = Notification;
//# sourceMappingURL=DomainNotification.js.map