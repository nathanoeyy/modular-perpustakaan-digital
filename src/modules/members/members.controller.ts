import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { MembersService } from './members.service';
import type { Member } from './members.service';

/**
 * MembersController menangani endpoint HTTP untuk domain Anggota (/members).
 */
@Controller('members')
export class MembersController {
  // Dependency Injection: menyuntikkan MembersService
  constructor(private readonly membersService: MembersService) {}

  @Get()
  findAll(): Member[] {
    return this.membersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Member {
    return this.membersService.findOne(id);
  }

  @Post()
  create(@Body() createMemberDto: Omit<Member, 'id'>): Member {
    return this.membersService.create(createMemberDto);
  }
}