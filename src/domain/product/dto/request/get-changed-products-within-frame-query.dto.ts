import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class GetChangedProductsWithinFrameQueryDto {
  @ApiProperty({ description: 'Start datetime (ISO)', type: String })
  @IsString()
  @Transform(({ value }) => new Date(value).toISOString())
  from: string;

  @ApiProperty({ description: 'End datetime (ISO)', type: String })
  @IsString()
  @Transform(({ value }) => new Date(value).toISOString())
  to: string;
}
