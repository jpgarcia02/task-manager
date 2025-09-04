"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = exports.TaskStatus = void 0;
var TaskStatus;
(function (TaskStatus) {
    TaskStatus["PENDING"] = "PENDING";
    TaskStatus["IN_PROGRESS"] = "IN_PROGRESS";
    TaskStatus["REVIEW"] = "REVIEW";
    TaskStatus["COMPLETED"] = "COMPLETED";
    TaskStatus["CANCELLED"] = "CANCELLED";
})(TaskStatus || (exports.TaskStatus = TaskStatus = {}));
class Task {
    title;
    description;
    status;
    userId;
    id;
    createdAt;
    updatedAt;
    constructor(title, description, status = TaskStatus.PENDING, userId) {
        this.title = title;
        this.description = description;
        this.status = status;
        this.userId = userId;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
    update(data) {
        Object.assign(this, data);
        this.updatedAt = new Date();
    }
}
exports.Task = Task;
//# sourceMappingURL=DomainTask.js.map