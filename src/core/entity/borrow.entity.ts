import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Book } from './book.entity';

@Entity()
export class Borrow {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.borrows)
  user: User;

  @ManyToOne(() => Book, (book) => book.borrows)
  book: Book;

  @CreateDateColumn()
  borrow_date: Date;

  @Column()
  due_date: Date;

  @Column({ nullable: true })
  return_date?: Date;

  @Column({ default: false })
  overdue: boolean;
}
