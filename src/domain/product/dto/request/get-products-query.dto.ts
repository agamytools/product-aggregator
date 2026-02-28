import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

//productsList all products with filters: name, price range, availability, provider + pagination
export class GetProductsQueryDto {
  @ApiPropertyOptional({
    description: 'Page number for pagination',
    type: Number,
  })
  @Transform(({ value }) => {
    if (value === undefined) {
      return undefined;
    }
    const parsedValue = parseInt(value);
    return isNaN(parsedValue) ? undefined : parsedValue;
  })
  @IsOptional()
  @IsInt()
  page?: number;

  @ApiPropertyOptional({ description: 'Limit number of results', type: Number })
  @Transform(({ value }) => {
    if (value === undefined) {
      return undefined;
    }
    const parsedValue = parseInt(value);
    return isNaN(parsedValue) ? undefined : parsedValue;
  })
  @IsOptional()
  @IsInt()
  limit?: number;

  @ApiPropertyOptional({ description: 'Cursor for pagination', type: String })
  @IsOptional()
  @IsString()
  cursor?: string;

  @ApiPropertyOptional({ description: 'Filter by product name', type: String })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: 'Minimum price filter', type: Number })
  @IsOptional()
  @IsInt()
  @Transform(({ value }) => {
    if (value === undefined) {
      return undefined;
    }
    const parsedValue = parseInt(value);
    return isNaN(parsedValue) ? undefined : parsedValue;
  })
  minPrice?: number;

  @ApiPropertyOptional({ description: 'Maximum price filter', type: Number })
  @IsOptional()
  @IsInt()
  @Transform(({ value }) => {
    if (value === undefined) {
      return undefined;
    }
    const parsedValue = parseInt(value);
    return isNaN(parsedValue) ? undefined : parsedValue;
  })
  maxPrice?: number;

  @ApiPropertyOptional({ description: 'Filter by availability', type: Boolean })
  @IsOptional()
  @IsBoolean()
  availability?: boolean;

  @ApiPropertyOptional({ description: 'Filter by provider', type: String })
  @IsOptional()
  @IsString()
  provider?: string;
}
