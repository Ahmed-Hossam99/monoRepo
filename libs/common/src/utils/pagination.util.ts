import { PaginatedResponseDto, PaginationDto } from '../dto';

export function createPaginatedResponse<T>(
  items: T[],
  total: number,
  paginationDto: PaginationDto,
): PaginatedResponseDto<T> {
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
