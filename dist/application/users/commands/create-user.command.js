"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserCommand = void 0;
const DomainUser_1 = require("../../../domain/users/DomainUser");
class CreateUserCommand {
    name;
    email;
    password;
    role;
    constructor(name, email, password, role = DomainUser_1.UserRole.USER) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }
}
exports.CreateUserCommand = CreateUserCommand;
//# sourceMappingURL=create-user.command.js.map