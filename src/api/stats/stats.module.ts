import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';

import { Borrow } from '../../core/entity/borrow.entity';
import { Book } from '../../core/entity/book.entity';
import { User } from '../../core/entity/user.entity';

import { AuthGuard } from 'src/infrastructure/guards/auth.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([Borrow, Book, User]),
    JwtModule.register({
      secret: 'your_jwt_secret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [StatsController],
  providers: [StatsService, AuthGuard],
})
export class StatsModule {}
