import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Borrow } from 'src/core/entity/borrow.entity';
import { Book } from 'src/core/entity/book.entity';
import { BookAction, BookHistory } from 'src/core/entity/book-history.entity';
import { Repository, DataSource, IsNull } from 'typeorm';

@Injectable()
export class BorrowService {
  constructor(
    @InjectRepository(Borrow)
    private borrowRepo: Repository<Borrow>,
    @InjectRepository(Book)
    private bookRepo: Repository<Book>,
    @InjectRepository(BookHistory)
    private historyRepo: Repository<BookHistory>,
    private dataSource: DataSource,
  ) {}

  async borrowBook(bookId: string, userId: string) {
    const book = await this.bookRepo.findOne({ where: { id: bookId } });
    if (!book || !book.available) {
      throw new BadRequestException('Book not available');
    }

    const activeBorrows = await this.borrowRepo.count({
      where: {
        user: { id: userId },
        return_date: IsNull(),
      },
    });

    if (activeBorrows >= 3) {
      throw new BadRequestException('You have reached the borrow limit 3');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const borrow = this.borrowRepo.create({
        user: { id: userId },
        book: { id: bookId },
        borrow_date: new Date(),
        due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });

      await queryRunner.manager.save(borrow);

      book.available = false;
      await queryRunner.manager.save(book);

      const history = this.historyRepo.create({
        user: { id: userId },
        book: { id: bookId },
        action: BookAction.BORROW,
        date: new Date(),
      });

      await queryRunner.manager.save(history);

      await queryRunner.commitTransaction();
      return borrow;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw new BadRequestException('Borrow failed');
    } finally {
      await queryRunner.release();
    }
  }

  async returnBook(borrowId: string, user: object, userId: string) {
    const borrow = await this.borrowRepo.findOne({
      where: { id: borrowId },
      relations: ['book'],
    });

    if (!borrow || borrow.user !== user || borrow.return_date) {
      throw new NotFoundException('Invalid borrow record');
    }

    borrow.return_date = new Date();
    borrow.overdue = borrow.due_date < borrow.return_date;

    borrow.book.available = true;

    await this.borrowRepo.save(borrow);
    await this.bookRepo.save(borrow.book);

    const history = this.historyRepo.create({
      user: { id: userId },
      book: { id: borrow.book.id },
      action: BookAction.BORROW,
      date: new Date(),
    });

    await this.historyRepo.save(history);

    return borrow;
  }

async getMyBorrows(userId: string) {
  const borrows = await this.borrowRepo.find({
    where: { user: { id: userId } },
    relations: ['book'],
    order: { borrow_date: 'DESC' },
  });

  return borrows;
}

}