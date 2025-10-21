import { PaginatedResponseDto, PaginationDto } from '../dto';
export declare function createPaginatedResponse<T>(items: T[], total: number, paginationDto: PaginationDto): PaginatedResponseDto<T>;
