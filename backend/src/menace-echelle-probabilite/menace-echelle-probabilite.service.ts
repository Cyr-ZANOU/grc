import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenaceEchelleProbabilite } from './menace-echelle-probabilite.entity';
import { CreateMenaceEchelleProbabiliteDto } from './create-menace-echelle-probabilite.dto';

@Injectable()
export class MenaceEchelleProbabiliteService {
  constructor(
    @InjectRepository(MenaceEchelleProbabilite)
    private readonly repository: Repository<MenaceEchelleProbabilite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateMenaceEchelleProbabiliteDto) {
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
