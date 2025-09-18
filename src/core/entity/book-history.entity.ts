import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Book } from './book.entity';
import { User } from './user.entity';

export enum BookAction {
  BORROW = 'borrow',
  RETURN = 'return',
}

@Entity()
export class BookHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Book, (book) => book.history)
  book: Book;

  @ManyToOne(() => User, (user) => user.history)
  user: User;

  @Column({ type: 'enum', enum: BookAction })
  action: BookAction;

  @CreateDateColumn()
  date: Date;
}
