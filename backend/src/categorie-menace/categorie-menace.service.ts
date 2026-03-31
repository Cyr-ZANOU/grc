import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategorieMenace } from './categorie-menace.entity';
import { CreateCategorieMenaceDto } from './create-categorie-menace.dto';

@Injectable()
export class CategorieMenaceService {
  constructor(
    @InjectRepository(CategorieMenace)
    private readonly repository: Repository<CategorieMenace>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateCategorieMenaceDto) {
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
