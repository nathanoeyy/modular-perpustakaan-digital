import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { LoansService } from './loans.service';
import type { Loan } from './loans.service';

interface CreateLoanDto {
  bookId: number;
  memberId: number;
}

/**
 * LoansController menangani endpoint HTTP untuk domain Peminjaman (/loans).
 */
@Controller('loans')
export class LoansController {
  // Dependency Injection: menyuntikkan LoansService
  constructor(private readonly loansService: LoansService) {}

  @Get()
  findAll(): Loan[] {
    return this.loansService.findAll();
  }

  // Fitur Nilai Plus (b): Daftar peminjaman aktif per member
  @Get('member/:memberId')
  findActiveByMember(
    @Param('memberId', ParseIntPipe) memberId: number,
  ): Loan[] {
    return this.loansService.findActiveByMember(memberId);
  }

  @Post()
  create(@Body() dto: CreateLoanDto): Loan {
    return this.loansService.create(dto.bookId, dto.memberId);
  }

  // Fitur Nilai Plus (a): Endpoint pengembalian buku
  @Patch(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number): Loan {
    return this.loansService.returnBook(id);
  }
}