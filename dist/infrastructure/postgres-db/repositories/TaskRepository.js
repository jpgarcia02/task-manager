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
exports.TaskRepository = void 0;
const common_1 = require("@nestjs/common");
const DomainTask_1 = require("../../../domain/tasks/DomainTask");
const postgres_service_1 = require("../postgres.service");
let TaskRepository = class TaskRepository {
    db;
    constructor(db) {
        this.db = db;
    }
    async create(task) {
        const query = `
      INSERT INTO tasks (title, description, status, user_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
        const result = await this.db.query(query, [
            task.title,
            task.description,
            task.status,
            task.userId ?? null
        ]);
        return this.mapTaskFromDb(result.rows[0]);
    }
    async findById(id) {
        const query = `SELECT * FROM tasks WHERE id = $1`;
        const result = await this.db.query(query, [id]);
        if (result.rows.length === 0)
            return null;
        return this.mapTaskFromDb(result.rows[0]);
    }
    async findAllWithFilters(filters) {
        const { status, search, userId, skip = 0, limit = 10, sortBy = 'created_at', order = 'DESC' } = filters;
        const allowedSort = new Set(['created_at', 'updated_at', 'title', 'id']);
        const sortColumn = allowedSort.has(sortBy) ? sortBy : 'created_at';
        const sortOrder = order === 'ASC' ? 'ASC' : 'DESC';
        let where = ' WHERE 1=1';
        const params = [];
        let idx = 1;
        if (status) {
            where += ` AND status = $${idx++}`;
            params.push(status);
        }
        if (search) {
            where += ` AND (title ILIKE $${idx} OR description ILIKE $${idx})`;
            params.push(`%${search}%`);
            idx++;
        }
        if (userId !== undefined) {
            where += ` AND user_id = $${idx++}`;
            params.push(userId);
        }
        const countQuery = `SELECT COUNT(*)::int AS total FROM tasks${where}`;
        const countResult = await this.db.query(countQuery, params);
        const total = countResult.rows[0] ? parseInt(countResult.rows[0].total, 10) : 0;
        const dataQuery = `
      SELECT * FROM tasks
      ${where}
      ORDER BY ${sortColumn} ${sortOrder}
      LIMIT $${idx++} OFFSET $${idx++}
    `;
        params.push(limit, skip);
        const result = await this.db.query(dataQuery, params);
        const tasks = result.rows.map(row => this.mapTaskFromDb(row));
        return [tasks, total];
    }
    async update(task) {
        if (!task.id)
            throw new Error('Task id is required');
        const query = `
      UPDATE tasks
      SET title = $1,
          description = $2,
          status = $3,
          user_id = $4,
          updated_at = now()
      WHERE id = $5
      RETURNING *
    `;
        const params = [
            task.title,
            task.description,
            task.status,
            task.userId ?? null,
            task.id
        ];
        const result = await this.db.query(query, params);
        if (result.rows.length === 0)
            throw new Error('Task not found');
        return this.mapTaskFromDb(result.rows[0]);
    }
    async delete(id) {
        const query = `DELETE FROM tasks WHERE id = $1`;
        await this.db.query(query, [id]);
    }
    mapTaskFromDb(row) {
        const task = new DomainTask_1.Task(row.title, row.description, row.status, row.user_id);
        task.id = row.id;
        task.createdAt = new Date(row.created_at);
        task.updatedAt = new Date(row.updated_at);
        return task;
    }
};
exports.TaskRepository = TaskRepository;
exports.TaskRepository = TaskRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgres_service_1.PostgresService])
], TaskRepository);
//# sourceMappingURL=TaskRepository.js.map