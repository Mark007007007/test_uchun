import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { FilterBookDto } from './dto/filter-book.dto';
import { AuthGuard } from 'src/infrastructure/guards/auth.guard';
import { RolesGuard } from 'src/infrastructure/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from 'src/core/entity/role.enum';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@ApiTags('Books')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('books')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Roles(Role.ADMIN, Role.LIBRARIAN)
  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiResponse({ status: 201, description: 'Book successfully created' })
  @ApiResponse({ status: 400, description: 'Validation failed' })
  create(@Body() dto: CreateBookDto) {
    return this.bookService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all books with optional filters' })
  @ApiQuery({ name: 'title', required: false, type: String, description: 'Filter by book title' })
  @ApiQuery({ name: 'author', required: false, type: String, description: 'Filter by author' })
  @ApiQuery({ name: 'published_year', required: false, type: Number, description: 'Filter by published year' })
  @ApiQuery({ name: 'available', required: false, type: Boolean, description: 'Filter by availability' })
  @ApiResponse({ status: 200, description: 'List of books' })
  findAll(@Query() filter: FilterBookDto) {
    return this.bookService.findAll(filter);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiParam({ name: 'id', description: 'Book ID', type: String })
  @ApiResponse({ status: 200, description: 'Book details' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  findOne(@Param('id') id: string) {
    return this.bookService.findOne(id);
  }

  @Roles(Role.ADMIN, Role.LIBRARIAN)
  @Patch(':id')
  @ApiOperation({ summary: 'Update a book by ID' })
  @ApiParam({ name: 'id', description: 'Book ID', type: String })
  @ApiResponse({ status: 200, description: 'Book successfully updated' })
  @ApiResponse({ status: 400, description: 'Validation failed' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  update(@Param('id') id: string, @Body() dto: UpdateBookDto) {
    return this.bookService.update(id, dto);
  }

  @Roles(Role.ADMIN, Role.LIBRARIAN)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book by ID' })
  @ApiParam({ name: 'id', description: 'Book ID', type: String })
  @ApiResponse({ status: 200, description: 'Book successfully deleted' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  remove(@Param('id') id: string) {
    return this.bookService.remove(id);
  }

  @Get(':id/history')
  @ApiOperation({ summary: 'Get borrow/return history of a book' })
  @ApiParam({ name: 'id', description: 'Book ID', type: String })
  @ApiResponse({ status: 200, description: 'Book history records' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  getHistory(@Param('id') id: string) {
    return this.bookService.getHistory(id);
  }
}
