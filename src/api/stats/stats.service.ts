import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Book } from '../../core/entity/book.entity';
import { Borrow } from '../../core/entity/borrow.entity';
import { User } from '../../core/entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class StatsService {
  constructor(
    @InjectRepository(Borrow)
    private readonly borrowRepo: Repository<Borrow>,

    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async getTopBooks(limit = 5): Promise<{ book: Book; borrowCount: number }[]> {
  const qb = this.borrowRepo.createQueryBuilder('borrow')
    .select('borrow.bookId', 'bookId')
    .addSelect('COUNT(borrow.id)', 'borrowCount')
    .groupBy('borrow.bookId')
    .orderBy('borrowCount', 'DESC')
    .limit(limit);

  const raw = await qb.getRawMany();

  const result: { book: Book; borrowCount: number }[] = [];

  for (const row of raw) {
    const book = await this.bookRepo.findOne({ where: { id: row.bookId } });
    if (book) {
      result.push({ book, borrowCount: parseInt(row.borrowCount, 10) });
    }
  }
  return result;
}

async getTopUsers(limit = 5): Promise<{ user: User; borrowCount: number }[]> {
  const qb = this.borrowRepo.createQueryBuilder('borrow')
    .select('borrow.userId', 'userId')
    .addSelect('COUNT(borrow.id)', 'borrowCount')
    .groupBy('borrow.userId')
    .orderBy('borrowCount', 'DESC')
    .limit(limit);

  const raw = await qb.getRawMany();

  const result: { user: User; borrowCount: number }[] = [];

  for (const row of raw) {
    const user = await this.userRepo.findOne({ where: { id: row.userId } });
    if (user) {
      result.push({ user, borrowCount: parseInt(row.borrowCount, 10) });
    }
  }
  return result;
}

}
