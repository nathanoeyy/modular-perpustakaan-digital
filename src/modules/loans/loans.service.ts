import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { BooksService } from '../books/books.service';
import { MembersService } from '../members/members.service';

/**
 * Interface Loan mendefinisikan struktur transaksi peminjaman buku.
 */
export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null;
}

/**
 * LoansService mengatur seluruh alur peminjaman dan pengembalian buku,
 * berkomunikasi dengan BooksService dan MembersService via DI.
 */
@Injectable()
export class LoansService {
  // Fitur Nilai Plus (d): Logging sederhana menggunakan NestJS Logger
  private readonly logger = new Logger(LoansService.name);
  private loans: Loan[] = [];

  // Dependency Injection lintas modul
  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  // Mengambil seluruh riwayat peminjaman
  findAll(): Loan[] {
    return this.loans;
  }

  // Fitur Nilai Plus (b): Mengambil daftar peminjaman aktif (belum dikembalikan) per member
  findActiveByMember(memberId: number): Loan[] {
    // Validasi member harus terdaftar (melempar 404 jika tidak ada)
    this.membersService.findOne(memberId);

    return this.loans.filter(
      (loan) => loan.memberId === memberId && loan.returnDate === null,
    );
  }

  // Membuat transaksi peminjaman buku baru
  create(bookId: number, memberId: number): Loan {
    // 1. Validasi keberadaan member & buku (otomatis 404 jika tidak ditemukan)
    const member = this.membersService.findOne(memberId);
    const book = this.booksService.findOne(bookId);

    // 2. Validasi stok buku harus > 0
    if (book.stock <= 0) {
      this.logger.warn(
        `Gagal pinjam: stok buku "${book.title}" (ID: ${bookId}) habis`,
      );
      throw new BadRequestException(
        `Stok buku "${book.title}" sedang tidak tersedia (0)`,
      );
    }

    // 3. Fitur Nilai Plus (c): Validasi member maksimal meminjam 3 buku aktif sekaligus
    const activeLoans = this.findActiveByMember(memberId);
    if (activeLoans.length >= 3) {
      this.logger.warn(
        `Gagal pinjam: member "${member.name}" (ID: ${memberId}) sudah meminjam 3 buku aktif`,
      );
      throw new BadRequestException(
        `Member "${member.name}" sudah mencapai batas maksimal 3 buku yang dipinjam sekaligus`,
      );
    }

    // 4. Kurangi stok buku sebanyak 1
    this.booksService.updateStock(bookId, -1);

    // 5. Catat transaksi peminjaman
    const newLoan: Loan = {
      id: this.loans.length + 1,
      bookId,
      memberId,
      loanDate: new Date().toISOString().split('T')[0],
      returnDate: null,
    };

    this.loans.push(newLoan);
    this.logger.log(
      `Peminjaman berhasil [Loan ID: ${newLoan.id}] - Member: ${member.name}, Buku: "${book.title}" (Sisa stok: ${book.stock})`,
    );

    return newLoan;
  }

  // Fitur Nilai Plus (a): Pengembalian buku yang menambah stok kembali
  returnBook(loanId: number): Loan {
    const loan = this.loans.find((item) => item.id === loanId);
    if (!loan) {
      throw new NotFoundException(`Data peminjaman dengan id ${loanId} tidak ditemukan`);
    }

    if (loan.returnDate !== null) {
      throw new BadRequestException(
        `Buku pada peminjaman id ${loanId} sudah dikembalikan sebelumnya pada ${loan.returnDate}`,
      );
    }

    // Set tanggal pengembalian dan tambahkan stok buku kembali (+1)
    loan.returnDate = new Date().toISOString().split('T')[0];
    const updatedBook = this.booksService.updateStock(loan.bookId, 1);

    this.logger.log(
      `Pengembalian berhasil [Loan ID: ${loan.id}] - Buku ID: ${loan.bookId} dikembalikan (Stok sekarang: ${updatedBook.stock})`,
    );

    return loan;
  }
}