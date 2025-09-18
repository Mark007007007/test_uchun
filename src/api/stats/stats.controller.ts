import { Controller, Get, UseGuards, Query } from '@nestjs/common';
import { StatsService } from './stats.service';
import { AuthGuard } from '../../infrastructure/guards/auth.guard';
import { RolesGuard } from '../../infrastructure/guards/roles.guard';
import { StatsQueryDto } from './dto/stats-query.dto';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';

@ApiTags('Stats')
@ApiBearerAuth()
@Controller('stats')
@UseGuards(AuthGuard, RolesGuard)
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('top-books')
  @ApiOperation({ summary: 'Top borrowed books', description: 'Return top 5 books by borrow count' })
  @ApiResponse({ status: 200, description: 'List of top books' })
  async getTopBooks(@Query() query: StatsQueryDto) {
    const topBooks = await this.statsService.getTopBooks(5);
    return {
      status: 'success',
      message: 'Top books fetched',
      data: topBooks,
    };
  }

  @Get('top-users')
  @ApiOperation({ summary: 'Top users by borrow count', description: 'Return top users who borrowed most books' })
  @ApiResponse({ status: 200, description: 'List of top users' })
  async getTopUsers(@Query() query: StatsQueryDto) {
    const topUsers = await this.statsService.getTopUsers(5);
    return {
      status: 'success',
      message: 'Top users fetched',
      data: topUsers,
    };
  }
}
