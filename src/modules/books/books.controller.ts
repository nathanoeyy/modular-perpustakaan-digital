import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { BooksService, type Book } from './books.service';

/**
 * BooksController menangani endpoint HTTP untuk domain Buku (/books).
 */
@Controller('books')
export class BooksController {
  // Dependency Injection: menyuntikkan BooksService ke dalam controller
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() createBookDto: Omit<Book, 'id'>): Book {
    return this.booksService.create(createBookDto);
  }
}