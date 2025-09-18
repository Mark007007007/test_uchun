import { IsOptional, IsString, IsBoolean, IsNumber } from 'class-validator';

export class UpdateBookDto {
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
