"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tag = void 0;
class Tag {
    name;
    color;
    id;
    createdAt;
    constructor(name, color = '#000000') {
        this.name = name;
        this.color = color;
        this.createdAt = new Date();
    }
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            color: this.color,
            createdAt: this.createdAt
        };
    }
}
exports.Tag = Tag;
//# sourceMappingURL=DomainTag.js.map