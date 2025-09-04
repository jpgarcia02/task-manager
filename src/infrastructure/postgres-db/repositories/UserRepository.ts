import { Injectable } from "@nestjs/common";
import { IUserRepository } from "src/domain/users/IUserRepository";
import { User } from "src/domain/users/DomainUser";
import { PostgresService } from "../postgres.service";
import { PaginatedDto } from "src/application/utilities/paginated.dto";

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(private readonly db: PostgresService) {}

  async create(user: User): Promise<User> {
    const query = this.db.getQuery("create-user");
    const result = await this.db.query(query, [
      user.name,
      user.email,
      user.password,
      user.role,
    ]);

    const row = result.rows[0];
    return new User(row.name, row.email, row.password, row.role, row.id);
  }

  async findAll(page?: number, limit?: number): Promise<PaginatedDto<User>> {
  // Valores predeterminados
  const pageNum = page ?? 1;
  const limitNum = limit ?? 10;
  const offset = (pageNum - 1) * limitNum;

  // Traer usuarios paginados desde getQuery
  const usersQuery = this.db.getQuery("find-all-users-paginated");
  const usersResult = await this.db.query(usersQuery, [limitNum, offset]);

  // Contar total de usuarios
  const countQuery = this.db.getQuery("count-all-users");
  const countResult = await this.db.query(countQuery);
  const total = parseInt(countResult.rows[0].count, 10);

  // Retornar PaginatedDto usando 4 argumentos separados
  return new PaginatedDto<User>(
    usersResult.rows.map(
      (row) => new User(row.name, row.email, row.password, row.role, row.id)
    ),
    total,
    pageNum,
    limitNum
  );
}

  async findById(id: number): Promise<User | null> {
    const query = this.db.getQuery("find-user-by-id");
    const result = await this.db.query(query, [id]);

    if (result.rows.length === 0) return null;
    const row = result.rows[0];
    return new User(row.name, row.email, row.password, row.role, row.id);
  }

  async findByEmail(email: string): Promise<User | null> {
    const query = this.db.getQuery("find-user-by-email");
    const result = await this.db.query(query, [email]);

    if (result.rows.length === 0) return null;
    const row = result.rows[0];
    return new User(row.name, row.email, row.password, row.role, row.id);
  }

  async update(id: number, user: User): Promise<User> {
    const query = this.db.getQuery("update-user");
    const result = await this.db.query(query, [
      user.name,
      user.email,
      user.password,
      user.role,
      id,
    ]);

    const row = result.rows[0];
    return new User(row.name, row.email, row.password, row.role, row.id);
  }

  async delete(id: number): Promise<void> {
    const query = this.db.getQuery("delete-user");
    await this.db.query(query, [id]);
  }
}
