import { Injectable, NotFoundException } from '@nestjs/common';

/**
 * Interface Book mendefinisikan struktur data entitas buku
 * yang dikelola dalam sistem perpustakaan.
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

/**
 * BooksService menangani business logic pengelolaan data buku (in-memory)
 * serta pembaruan stok saat terjadi peminjaman atau pengembalian.
 */
@Injectable()
export class BooksService {
  // Data awal buku tersimpan di memori
  private books: Book[] = [
    {
      id: 1,
      title: 'Clean Architecture',
      author: 'Robert C. Martin',
      isbn: '978-0134494166',
      stock: 5,
    },
    {
      id: 2,
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      isbn: '978-1449373320',
      stock: 2,
    },
  ];

  // Mengambil seluruh daftar buku
  findAll(): Book[] {
    return this.books;
  }

  // Mencari detail buku berdasarkan ID; melempar 404 jika tidak ditemukan
  findOne(id: number): Book {
    const book = this.books.find((item) => item.id === id);
    if (!book) {
      throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
    }
    return book;
  }

  // Menambahkan data buku baru ke dalam daftar
  create(data: Omit<Book, 'id'>): Book {
    const newBook: Book = {
      id: this.books.length + 1,
      ...data,
    };
    this.books.push(newBook);
    return newBook;
  }

  // Memperbarui jumlah stok buku (nilai negatif untuk pinjam, positif untuk kembali)
  updateStock(id: number, delta: number): Book {
    const book = this.findOne(id);
    book.stock += delta;
    return book;
  }
}