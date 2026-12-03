import { Module } from '@nestjs/common';
import { MembersController } from './members.controller';
import { MembersService } from './members.service';

/**
 * MembersModule mengenkapsulasi fitur manajemen anggota dan mengekspor MembersService
 * agar dapat diakses oleh modul lain seperti LoansModule.
 */
@Module({
  controllers: [MembersController],
  providers: [MembersService],
  exports: [MembersService],
})
export class MembersModule {}