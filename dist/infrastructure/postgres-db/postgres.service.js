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
exports.PostgresService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const fs_1 = require("fs");
const path_1 = require("path");
const pg_1 = require("pg");
let PostgresService = class PostgresService {
    configService;
    _pool;
    _queries = {};
    constructor(configService) {
        this.configService = configService;
        const config = {
            host: this.configService.get('DB_HOST'),
            user: this.configService.get('DB_USER'),
            database: this.configService.get('DB_NAME'),
            password: this.configService.get('DB_PASSWORD'),
            port: this.configService.get('DB_PORT'),
        };
        if (!config.host || !config.user || !config.database || !config.password || !config.port) {
            throw new Error('Postgres config not found in .env file');
        }
        this._pool = new pg_1.Pool(config);
        this.connect();
        this.loadQueries();
    }
    async connect() {
        try {
            await this._pool.connect();
            console.log('/** CONNECTED AT POSTGRES NEW SERVICE **/');
        }
        catch (err) {
            console.error('/** ERROR CONNECTED DB: **/', err);
            throw err;
        }
    }
    loadQueries() {
        const queriesDir = (0, path_1.join)(process.cwd(), 'src', 'infrastructure', 'postgres-db', 'queries');
        const loadRecursive = (dir) => {
            const files = (0, fs_1.readdirSync)(dir);
            files.forEach((file) => {
                const fullPath = (0, path_1.join)(dir, file);
                if ((0, fs_1.statSync)(fullPath).isDirectory()) {
                    loadRecursive(fullPath);
                }
                else if (file.endsWith('.sql')) {
                    const queryName = file.replace('.sql', '');
                    this._queries[queryName] = (0, fs_1.readFileSync)(fullPath, 'utf-8');
                }
            });
        };
        loadRecursive(queriesDir);
    }
    getQuery(name) {
        const query = this._queries[name];
        console.log(`Buscando query: "${name}"`);
        if (!query) {
            throw new Error(`Query "${name}" not found.`);
        }
        return query;
    }
    query = async (query, values = []) => {
        const client = await this._pool.connect();
        try {
            return await client.query(query, values);
        }
        catch (err) {
            console.error('/** ERROR EXECUTING QUERY **/', err);
            throw err;
        }
        finally {
            client.release();
        }
    };
    queryWithTransaction = async (queries) => {
        const client = await this._pool.connect();
        const results = [];
        try {
            await client.query('BEGIN');
            for (const { query, values } of queries) {
                const result = await client.query(query, values || []);
                results.push(result);
            }
            await client.query('COMMIT');
            return results;
        }
        catch (err) {
            await client.query('ROLLBACK');
            console.error('/** ERROR EXECUTING TRANSACTION **/', err);
            throw new Error('Transaction failed');
        }
        finally {
            client.release();
        }
    };
    queryWithTransactionDynamicArguments = async (queries) => {
        const client = await this._pool.connect();
        const results = {};
        try {
            await client.query('BEGIN');
            for (const { name, query, values } of queries) {
                const queryText = query(results);
                const queryValues = values ? values(results) : [];
                const result = await client.query(queryText, queryValues);
                results[name] = result;
            }
            await client.query('COMMIT');
            return results;
        }
        catch (err) {
            await client.query('ROLLBACK');
            console.error('/** ERROR EXECUTING TRANSACTION **/', err);
            throw new Error('Transaction failed');
        }
        finally {
            client.release();
        }
    };
    async onModuleInit() {
    }
    async disconnect() {
        try {
            await this._pool.end();
            console.log('/** DISCONNECTED FROM POSTGRES **/');
        }
        catch (err) {
            console.error('/** ERROR DISCONNECTING FROM POSTGRES **/', err);
        }
    }
    async onApplicationShutdown() {
        await this.disconnect();
    }
};
exports.PostgresService = PostgresService;
exports.PostgresService = PostgresService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], PostgresService);
//# sourceMappingURL=postgres.service.js.map