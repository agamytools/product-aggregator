import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';

export class GetProductQueryDto {
  @ApiProperty({
    name: 'includePriceHistory',
    required: false,
    type: Boolean,
    description: 'Include price history',
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  includePriceHistory?: boolean;
}
