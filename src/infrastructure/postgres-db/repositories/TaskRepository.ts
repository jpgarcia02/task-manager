import { Injectable } from "@nestjs/common";
import { Task, TaskStatus } from "../../../domain/tasks/DomainTask";
import { ITaskRepository } from "../../../domain/tasks/ITaskRepository";
import { PostgresService } from "../postgres.service";

interface TaskFilters {
  status?: TaskStatus;
  search?: string;
  userId?: number;
  skip?: number;
  limit?: number;
  sortBy?: string;
  order?: 'ASC' | 'DESC';
}

@Injectable()
export class TaskRepository implements ITaskRepository {
  constructor(private readonly db: PostgresService) {}

  async create(task: Task): Promise<Task> {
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

  async findById(id: number): Promise<Task | null> {
    const query = `SELECT * FROM tasks WHERE id = $1`;
    const result = await this.db.query(query, [id]);
    if (result.rows.length === 0) return null;

    return this.mapTaskFromDb(result.rows[0]);
  }

  async findAllWithFilters(filters: TaskFilters): Promise<[Task[], number]> {
    const {
      status,
      search,
      userId,
      skip = 0,
      limit = 10,
      sortBy = 'created_at',
      order = 'DESC'
    } = filters;

    // whitelist para evitar SQL injection en ORDER BY
    const allowedSort = new Set(['created_at', 'updated_at', 'title', 'id']);
    const sortColumn = allowedSort.has(sortBy) ? sortBy : 'created_at';
    const sortOrder = order === 'ASC' ? 'ASC' : 'DESC';

    let where = ' WHERE 1=1';
    const params: any[] = [];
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

    // total count (without limit/offset)
    const countQuery = `SELECT COUNT(*)::int AS total FROM tasks${where}`;
    const countResult = await this.db.query(countQuery, params);
    const total = countResult.rows[0] ? parseInt(countResult.rows[0].total, 10) : 0;

    // pagination + order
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

  // Firma simple: update(task: Task)
  async update(task: Task): Promise<Task> {
    if (!task.id) throw new Error('Task id is required');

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
    if (result.rows.length === 0) throw new Error('Task not found');

    return this.mapTaskFromDb(result.rows[0]);
  }

  async delete(id: number): Promise<void> {
    const query = `DELETE FROM tasks WHERE id = $1`;
    await this.db.query(query, [id]);
  }

  private mapTaskFromDb(row: any): Task {
    const task = new Task(
      row.title,
      row.description,
      row.status as TaskStatus,
      row.user_id // userId en la entidad
    );
    
    task.id = row.id;
    task.createdAt = new Date(row.created_at);
    task.updatedAt = new Date(row.updated_at);

    return task;
  }
}
