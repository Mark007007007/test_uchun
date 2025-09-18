import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { Borrow } from 'src/core/entity/borrow.entity';
import { Book } from 'src/core/entity/book.entity';
import { BookHistory } from 'src/core/entity/book-history.entity';

import { BorrowService } from './borrow.service';
import { BorrowController } from './borrow.controller';
import { AuthGuard } from 'src/infrastructure/guards/auth.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([Borrow, Book, BookHistory]),
    JwtModule.register({
      secret: 'your_jwt_secret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [BorrowService, AuthGuard],
  controllers: [BorrowController],
})
export class BorrowModule {}
