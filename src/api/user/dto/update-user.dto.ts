import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { Role } from 'src/core/entity/role.enum';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  full_name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
