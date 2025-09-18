import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from 'src/core/entity/book.entity';
import { BookHistory } from 'src/core/entity/book-history.entity';
import { BookService } from './book.service';
import { BookController } from './book.controller';
import { JwtModule } from '@nestjs/jwt';
import { AuthGuard } from '../../infrastructure/guards/auth.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([Book, BookHistory]),
    JwtModule.register({
      secret: 'your_jwt_secret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [BookService, AuthGuard],
  controllers: [BookController],
})
export class BookModule {}
