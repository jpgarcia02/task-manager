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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const common_1 = require("@nestjs/common");
const DomainUser_1 = require("../../../domain/users/DomainUser");
const postgres_service_1 = require("../postgres.service");
const paginated_dto_1 = require("../../../application/utilities/paginated.dto");
let UserRepository = class UserRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async create(user) {
        const query = this.db.getQuery("create-user");
        const result = await this.db.query(query, [
            user.name,
            user.email,
            user.password,
            user.role,
        ]);
        const row = result.rows[0];
        return new DomainUser_1.User(row.name, row.email, row.password, row.role, row.id);
    }
    async findAll(page, limit) {
        const pageNum = page ?? 1;
        const limitNum = limit ?? 10;
        const offset = (pageNum - 1) * limitNum;
        const usersQuery = this.db.getQuery("find-all-users-paginated");
        const usersResult = await this.db.query(usersQuery, [limitNum, offset]);
        const countQuery = this.db.getQuery("count-all-users");
        const countResult = await this.db.query(countQuery);
        const total = parseInt(countResult.rows[0].count, 10);
        return new paginated_dto_1.PaginatedDto(usersResult.rows.map((row) => new DomainUser_1.User(row.name, row.email, row.password, row.role, row.id)), total, pageNum, limitNum);
    }
    async findById(id) {
        const query = this.db.getQuery("find-user-by-id");
        const result = await this.db.query(query, [id]);
        if (result.rows.length === 0)
            return null;
        const row = result.rows[0];
        return new DomainUser_1.User(row.name, row.email, row.password, row.role, row.id);
    }
    async findByEmail(email) {
        const query = this.db.getQuery("find-user-by-email");
        const result = await this.db.query(query, [email]);
        if (result.rows.length === 0)
            return null;
        const row = result.rows[0];
        return new DomainUser_1.User(row.name, row.email, row.password, row.role, row.id);
    }
    async update(id, user) {
        const query = this.db.getQuery("update-user");
        const result = await this.db.query(query, [
            user.name,
            user.email,
            user.password,
            user.role,
            id,
        ]);
        const row = result.rows[0];
        return new DomainUser_1.User(row.name, row.email, row.password, row.role, row.id);
    }
    async delete(id) {
        const query = this.db.getQuery("delete-user");
        await this.db.query(query, [id]);
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgres_service_1.PostgresService])
], UserRepository);
//# sourceMappingURL=UserRepository.js.map