"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserCommand = void 0;
class UpdateUserCommand {
    id;
    name;
    email;
    password;
    role;
    constructor(id, name, email, password, role) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }
}
exports.UpdateUserCommand = UpdateUserCommand;
//# sourceMappingURL=update-user.command.js.map