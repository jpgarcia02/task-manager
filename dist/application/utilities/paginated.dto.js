"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginatedDto = void 0;
class PaginatedDto {
    data;
    total;
    page;
    limit;
    constructor(data, total, page, limit) {
        this.data = data;
        this.total = total;
        this.page = page;
        this.limit = limit;
    }
}
exports.PaginatedDto = PaginatedDto;
//# sourceMappingURL=paginated.dto.js.map