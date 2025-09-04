import { ResponseDto } from './response.dto';

export class ResponseUtil {
  static success<T>(data: T, message?: string): ResponseDto<T> {
    return ResponseDto.success(data, message);
  }

  static error<T>(message: string, error?: any): ResponseDto<T> {
    return ResponseDto.error(message, error);
  }
}
