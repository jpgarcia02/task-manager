import {
  Injectable,
  OnApplicationShutdown,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';
import { Pool, PoolClient, QueryResult } from 'pg';

@Injectable()
export class PostgresService implements OnApplicationShutdown, OnModuleInit {
  private readonly _pool: Pool;
  private readonly _queries: Record<string, string> = {};

  constructor(
    private readonly configService: ConfigService,
  ) {
    const config = {
      host: this.configService.get<string>('DB_HOST'),
      user: this.configService.get<string>('DB_USER'),
      database: this.configService.get<string>('DB_NAME'),
      password: this.configService.get<string>('DB_PASSWORD'),
      port: this.configService.get<number>('DB_PORT'),
    };

    if (!config.host || !config.user || !config.database || !config.password || !config.port) {
      throw new Error('Postgres config not found in .env file');
    }

    this._pool = new Pool(config);
    this.connect();
    this.loadQueries();
  }

  private async connect(): Promise<void> {
    try {
      await this._pool.connect();
      console.log('/** CONNECTED AT POSTGRES NEW SERVICE **/');
    } catch (err) {
      console.error('/** ERROR CONNECTED DB: **/', err);
      throw err;
    }
  }

  private loadQueries(): void {
    const queriesDir = join(process.cwd(), 'src', 'infrastructure', 'postgres-db', 'queries');

    const loadRecursive = (dir: string): void => {
      const files = readdirSync(dir);

      files.forEach((file) => {
        const fullPath = join(dir, file);
        if (statSync(fullPath).isDirectory()) {
          loadRecursive(fullPath);
        } else if (file.endsWith('.sql')) {
          const queryName = file.replace('.sql', '');
          this._queries[queryName] = readFileSync(fullPath, 'utf-8');
        }
      });
    };

    loadRecursive(queriesDir);
  }

  public getQuery(name: string): string {
    const query = this._queries[name];
    console.log(`Buscando query: "${name}"`);
 
    if (!query) {
      throw new Error(`Query "${name}" not found.`);
    }
    return query;
  }

  public query = async <T extends Record<string, any>>(
    query: string,
    values: any[] = [],
  ): Promise<QueryResult<T>> => {
    const client = await this._pool.connect();
    try {
      return await client.query<T>(query, values);
    } catch (err) {
      console.error('/** ERROR EXECUTING QUERY **/', err);
      throw err;
    } finally {
      client.release();
    }
  };

  public queryWithTransaction = async <T extends Record<string, any>>(
    queries: { query: string; values?: any[] }[],
  ): Promise<QueryResult<T>[]> => {
    const client = await this._pool.connect();
    const results: QueryResult<T>[] = [];

    try {
      await client.query('BEGIN');

      for (const { query, values } of queries) {
        const result = await client.query<T>(query, values || []);
        results.push(result);
      }
      await client.query('COMMIT');
      return results;
    } catch (err) {
      await client.query('ROLLBACK');
      console.error('/** ERROR EXECUTING TRANSACTION **/', err);
      throw new Error('Transaction failed');
    } finally {
      client.release();
    }
  };

  public queryWithTransactionDynamicArguments = async <T extends Record<string, any>>(
    queries: {
      name: string;
      query: (results: Record<string, QueryResult<any>>) => string;
      values?: (results: Record<string, QueryResult<any>>) => any[];
    }[],
  ): Promise<Record<string, QueryResult<T>>> => {
    const client = await this._pool.connect();
    const results: Record<string, QueryResult<T>> = {};

    try {
      await client.query('BEGIN');

      for (const { name, query, values } of queries) {
        const queryText = query(results);
        const queryValues = values ? values(results) : [];
        const result = await client.query<T>(queryText, queryValues);
        results[name] = result;
      }

      await client.query('COMMIT');
      return results;
    } catch (err) {
      await client.query('ROLLBACK');
      console.error('/** ERROR EXECUTING TRANSACTION **/', err);
      throw new Error('Transaction failed');
    } finally {
      client.release();
    }
  };

  async onModuleInit() {
    // La conexión ya se establece en el constructor
  }

  private async disconnect(): Promise<void> {
    try {
      await this._pool.end();
      console.log('/** DISCONNECTED FROM POSTGRES **/');
    } catch (err) {
      console.error('/** ERROR DISCONNECTING FROM POSTGRES **/', err);
    }
  }

  async onApplicationShutdown(): Promise<void> {
    await this.disconnect();
  }
}
