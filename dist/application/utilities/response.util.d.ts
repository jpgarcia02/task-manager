import { ResponseDto } from './response.dto';
export declare class ResponseUtil {
    static success<T>(data: T, message?: string): ResponseDto<T>;
    static error<T>(message: string, error?: any): ResponseDto<T>;
}
