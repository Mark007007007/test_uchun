import {
  Controller,
  Param,
  Post,
  UseGuards,
  Req,
  Patch,
  Get,
} from '@nestjs/common';
import { BorrowService } from './borrow.service';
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
} from '@nestjs/swagger';

@ApiTags('Borrow')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('borrow')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @Roles(Role.READER, Role.ADMIN, Role.LIBRARIAN)
  @Post(':bookId')
  @ApiOperation({ summary: 'Borrow a book' })
  @ApiParam({ name: 'bookId', description: 'ID of the book to borrow', type: 'string' })
  @ApiResponse({ status: 201, description: 'Book successfully borrowed' })
  @ApiResponse({ status: 400, description: 'Book not available or borrow limit reached' })
  borrow(@Param('bookId') bookId: string, @Req() req) {
    return this.borrowService.borrowBook(bookId, req.user.sub);
  }

  @Patch(':id/return')
  @ApiOperation({ summary: 'Return a borrowed book' })
  @ApiParam({ name: 'id', description: 'Borrow record ID', type: 'string' })
  @ApiResponse({ status: 200, description: 'Book successfully returned' })
  @ApiResponse({ status: 404, description: 'Borrow record not found or invalid' })
  return(@Param('id') id: string, @Req() req) {
    return this.borrowService.returnBook(id, req.user, req.user.sub);
  }

  @Get('my')
  @Roles(Role.READER, Role.ADMIN, Role.LIBRARIAN)
  @ApiOperation({ summary: 'Get my borrow records' })
  @ApiResponse({ status: 200, description: 'List of borrow records' })
  myBorrows(@Req() req) {
    return this.borrowService.getMyBorrows(req.user.sub);
  }
}
