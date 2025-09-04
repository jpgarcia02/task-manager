"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DomainAuth = void 0;
class DomainAuth {
    userId;
    email;
    role;
    constructor(userId, email, role) {
        this.userId = userId;
        this.email = email;
        this.role = role;
    }
    toJSON() {
        return {
            userId: this.userId,
            email: this.email,
            role: this.role
        };
    }
}
exports.DomainAuth = DomainAuth;
//# sourceMappingURL=DomainAuth.js.map