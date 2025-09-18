import { IsUUID, IsOptional, IsDateString, IsBoolean } from 'class-validator';

export class CreateBorrowDto {
  @IsUUID()
  userId: string;

  @IsUUID()
  bookId: string;

  @IsDateString()
  @IsOptional()
  borrow_date?: string;

  @IsDateString()
  due_date: string;
}

export class ReturnBorrowDto {
  @IsUUID()
  borrowId: string;
}
