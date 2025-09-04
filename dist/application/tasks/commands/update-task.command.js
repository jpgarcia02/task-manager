"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTaskCommand = void 0;
class UpdateTaskCommand {
    id;
    title;
    description;
    status;
    userId;
    constructor(id, title, description, status, userId) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
        this.userId = userId;
    }
}
exports.UpdateTaskCommand = UpdateTaskCommand;
//# sourceMappingURL=update-task.command.js.map