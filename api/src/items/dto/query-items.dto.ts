import { IsOptional, IsInt, Min, IsIn, IsString } from 'class-validator'
import { Type } from 'class-transformer'

export class QueryItemsDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 5

  @IsOptional()
  @IsIn(['name', 'type', 'category', 'price', 'createdAt', 'updatedAt'])
  sortBy?: string = 'createdAt'

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc'

  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsString()
  type?: string

  @IsOptional()
  @IsString()
  category?: string
}
