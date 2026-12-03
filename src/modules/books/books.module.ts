import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

/**
 * BooksModule mengenkapsulasi fitur manajemen buku dan mengekspor BooksService
 * agar dapat digunakan oleh LoansModule melalui Dependency Injection.
 */
@Module({
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService],
})
export class BooksModule {}