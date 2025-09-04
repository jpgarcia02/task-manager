"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseUtil = void 0;
const response_dto_1 = require("./response.dto");
class ResponseUtil {
    static success(data, message) {
        return response_dto_1.ResponseDto.success(data, message);
    }
    static error(message, error) {
        return response_dto_1.ResponseDto.error(message, error);
    }
}
exports.ResponseUtil = ResponseUtil;
//# sourceMappingURL=response.util.js.map