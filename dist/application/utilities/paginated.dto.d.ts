export declare class PaginatedDto<T> {
    readonly data: T[];
    readonly total: number;
    readonly page: number;
    readonly limit: number;
    constructor(data: T[], total: number, page: number, limit: number);
}
