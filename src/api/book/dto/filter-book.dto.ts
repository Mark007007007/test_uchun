import { IsOptional, IsString, IsBoolean, IsNumber } from 'class-validator';

export class FilterBookDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  author?: string;

  @IsOptional()
  @IsNumber()
  published_year?: number;

  @IsOptional()
  @IsBoolean()
  available?: boolean;
}
