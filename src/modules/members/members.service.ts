import { Injectable, NotFoundException } from '@nestjs/common';

/**
 * Interface Member mendefinisikan struktur data anggota perpustakaan.
 */
export interface Member {
  id: number;
  name: string;
  email: string;
  memberType: 'Reguler' | 'VIP' | string;
}

/**
 * MembersService menangani business logic pengelolaan data anggota (in-memory).
 */
@Injectable()
export class MembersService {
  // Data awal anggota tersimpan di memori
  private members: Member[] = [
    {
      id: 1,
      name: 'Natalia Chrisna',
      email: 'natalia@example.com',
      memberType: 'Reguler',
    },
    {
      id: 2,
      name: 'Rivi Pratama',
      email: 'rivi@example.com',
      memberType: 'VIP',
    },
  ];

  // Mengambil seluruh daftar anggota
  findAll(): Member[] {
    return this.members;
  }

  // Mencari anggota berdasarkan ID; melempar 404 jika tidak ditemukan
  findOne(id: number): Member {
    const member = this.members.find((item) => item.id === id);
    if (!member) {
      throw new NotFoundException(`Member dengan id ${id} tidak ditemukan`);
    }
    return member;
  }

  // Mendaftarkan anggota baru
  create(data: Omit<Member, 'id'>): Member {
    const newMember: Member = {
      id: this.members.length + 1,
      ...data,
    };
    this.members.push(newMember);
    return newMember;
  }
}