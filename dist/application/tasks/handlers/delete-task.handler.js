"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteTaskHandler = void 0;
const common_1 = require("@nestjs/common");
let DeleteTaskHandler = class DeleteTaskHandler {
    iTaskRepository;
    constructor(iTaskRepository) {
        this.iTaskRepository = iTaskRepository;
    }
    async execute(command) {
        const existingTask = await this.iTaskRepository.findById(command.id);
        if (!existingTask) {
            throw new Error(`Task with id ${command.id} not found`);
        }
        await this.iTaskRepository.delete(command.id);
    }
};
exports.DeleteTaskHandler = DeleteTaskHandler;
exports.DeleteTaskHandler = DeleteTaskHandler = __decorate([
    __param(0, (0, common_1.Inject)('ITaskRepository')),
    __metadata("design:paramtypes", [Object])
], DeleteTaskHandler);
//# sourceMappingURL=delete-task.handler.js.map