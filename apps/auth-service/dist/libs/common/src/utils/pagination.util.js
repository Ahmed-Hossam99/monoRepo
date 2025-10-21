"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPaginatedResponse = createPaginatedResponse;
function createPaginatedResponse(items, total, paginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const pages = Math.ceil(total / limit);
    return {
        items,
        total,
        page,
        limit,
        pages,
    };
}
//# sourceMappingURL=pagination.util.js.map