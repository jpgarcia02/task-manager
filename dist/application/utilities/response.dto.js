"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseDto = void 0;
class ResponseDto {
    success;
    message;
    data;
    error;
    constructor(success, message, data, error) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.error = error;
    }
    static success(data, message = 'Operation successful') {
        return new ResponseDto(true, message, data);
    }
    static error(message, error) {
        return new ResponseDto(false, message, undefined, error);
    }
}
exports.ResponseDto = ResponseDto;
//# sourceMappingURL=response.dto.js.map