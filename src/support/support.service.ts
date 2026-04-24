import { Injectable } from '@nestjs/common';
import { CreateSupportDto } from './dto/create-support.dto';
import { UpdateSupportDto } from './dto/update-support.dto';

@Injectable()
export class SupportService {
  private supports: CreateSupportDto[] = [];

  create(dto: CreateSupportDto) {
    this.supports.push(dto);
    return dto;
  }

  findAll() {
    return this.supports;
  }

  findOne(id: string) {
    return this.supports.find(s => s.id === id);
  }

  update(id: string, dto: UpdateSupportDto) {
    const support = this.findOne(id);
    if (!support) return null;

    Object.assign(support, dto);
    return support;
  }

  remove(id: string) {
    this.supports = this.supports.filter(s => s.id !== id);
    return { message: 'Solicitud eliminada' };
  }
}