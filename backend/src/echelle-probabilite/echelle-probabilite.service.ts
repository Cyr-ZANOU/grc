import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EchelleProbabilite } from './echelle-probabilite.entity';
import { CreateEchelleProbabiliteDto } from './create-echelle-probabilite.dto';

@Injectable()
export class EchelleProbabiliteService {
  constructor(
    @InjectRepository(EchelleProbabilite)
    private readonly repository: Repository<EchelleProbabilite>,
  ) {}

  findAll() {
    return this.repository.find({ order: { valeur: 'ASC' } });
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateEchelleProbabiliteDto) {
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
