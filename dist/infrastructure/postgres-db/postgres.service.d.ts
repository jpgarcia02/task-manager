import { OnApplicationShutdown, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { QueryResult } from 'pg';
export declare class PostgresService implements OnApplicationShutdown, OnModuleInit {
    private readonly configService;
    private readonly _pool;
    private readonly _queries;
    constructor(configService: ConfigService);
    private connect;
    private loadQueries;
    getQuery(name: string): string;
    query: <T extends Record<string, any>>(query: string, values?: any[]) => Promise<QueryResult<T>>;
    queryWithTransaction: <T extends Record<string, any>>(queries: {
        query: string;
        values?: any[];
    }[]) => Promise<QueryResult<T>[]>;
    queryWithTransactionDynamicArguments: <T extends Record<string, any>>(queries: {
        name: string;
        query: (results: Record<string, QueryResult<any>>) => string;
        values?: (results: Record<string, QueryResult<any>>) => any[];
    }[]) => Promise<Record<string, QueryResult<T>>>;
    onModuleInit(): Promise<void>;
    private disconnect;
    onApplicationShutdown(): Promise<void>;
}
