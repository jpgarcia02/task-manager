export class ResponseDto<T> {
  readonly success: boolean;
  readonly message: string;
  readonly data?: T;
  readonly error?: any;

  private constructor(success: boolean, message: string, data?: T, error?: any) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.error = error;
  }

  static success<T>(data: T, message = 'Operation successful'): ResponseDto<T> {
    return new ResponseDto(true, message, data);
  }

  static error<T>(message: string, error?: any): ResponseDto<T> {
    return new ResponseDto(false, message, undefined!, error);
  }
}
