import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from 'src/core/entity/book.entity';
import { Repository } from 'typeorm';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { FilterBookDto } from './dto/filter-book.dto';
import { BookHistory } from 'src/core/entity/book-history.entity';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private bookRepo: Repository<Book>,
    @InjectRepository(BookHistory)
    private historyRepo: Repository<BookHistory>,
  ) {}

  async create(dto: CreateBookDto) {
    const book = this.bookRepo.create(dto);
    return this.bookRepo.save(book);
  }

  async findAll(filter: FilterBookDto) {
    const qb = this.bookRepo.createQueryBuilder('book');

    if (filter.title)
      qb.andWhere('LOWER(book.title) LIKE LOWER(:title)', {
        title: `%${filter.title}%`,
      });

    if (filter.author)
      qb.andWhere('LOWER(book.author) LIKE LOWER(:author)', {
        author: `%${filter.author}%`,
      });

    if (filter.published_year)
      qb.andWhere('book.published_year = :year', {
        year: filter.published_year,
      });

    if (filter.available !== undefined)
      qb.andWhere('book.available = :available', {
        available: filter.available,
      });

    return qb.getMany();
  }

  async findOne(id: string) {
    const book = await this.bookRepo.findOne({ where: { id } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async update(id: string, dto: UpdateBookDto) {
    const book = await this.findOne(id);
    Object.assign(book, dto);
    return this.bookRepo.save(book);
  }

  async remove(id: string) {
    const book = await this.findOne(id);
    return this.bookRepo.remove(book);
  }

  async getHistory(id: string) {
    return this.historyRepo.find({
      where: { book: { id } },
      relations: ['user'],
      order: { date: 'DESC' },
    });
  }
}
