import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Statut } from './statut.entity';
import { CreateStatutDto } from './create-statut.dto';

@Injectable()
export class StatutService {
  constructor(
    @InjectRepository(Statut)
    private readonly repository: Repository<Statut>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateStatutDto) {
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
