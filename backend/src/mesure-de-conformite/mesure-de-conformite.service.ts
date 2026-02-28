import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MesureDeConformite } from './mesure-de-conformite.entity';
import { CreateMesureDeConformiteDto } from './create-mesure-de-conformite.dto';

@Injectable()
export class MesureDeConformiteService {
  constructor(
    @InjectRepository(MesureDeConformite)
    private readonly repository: Repository<MesureDeConformite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateMesureDeConformiteDto) {
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }
}
