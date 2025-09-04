export declare class ResponseDto<T> {
    readonly success: boolean;
    readonly message: string;
    readonly data?: T;
    readonly error?: any;
    private constructor();
    static success<T>(data: T, message?: string): ResponseDto<T>;
    static error<T>(message: string, error?: any): ResponseDto<T>;
}
