"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTaskCommand = void 0;
class CreateTaskCommand {
    title;
    description;
    status;
    userId;
    constructor(title, description, status, userId) {
        this.title = title;
        this.description = description;
        this.status = status;
        this.userId = userId;
    }
}
exports.CreateTaskCommand = CreateTaskCommand;
//# sourceMappingURL=create-task.command.js.map