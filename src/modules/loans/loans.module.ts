import { Module } from '@nestjs/common';
import { BooksModule } from '../books/books.module';
import { MembersModule } from '../members/members.module';
import { LoansController } from './loans.controller';
import { LoansService } from './loans.service';

/**
 * LoansModule mengimpor BooksModule dan MembersModule agar LoansService
 * dapat mengakses BooksService dan MembersService melalui Dependency Injection.
 */
@Module({
  imports: [BooksModule, MembersModule],
  controllers: [LoansController],
  providers: [LoansService],
})
export class LoansModule {}