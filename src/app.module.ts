import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './core/entity/user.entity';
import { Book } from './core/entity/book.entity';
import { Borrow } from './core/entity/borrow.entity';
import { BookHistory } from './core/entity/book-history.entity';

import { AuthModule } from './api/auth/auth.module';
import { UserModule } from './api/user/user.module';
import { BookModule } from './api/book/book.module';
import { BorrowModule } from './api/borrow/borrow.module';
import { StatsModule } from './api/stats/stats.module';

import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT!, 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [User, Book, Borrow, BookHistory],
      synchronize: true,
    }),

    AuthModule,
    UserModule,
    BookModule,
    BorrowModule,
    StatsModule,
  ],
})
export class AppModule {}
