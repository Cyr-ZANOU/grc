import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AffectationActif } from './affectation-actif.entity';
import { CreateAffectationActifDto } from './create-affectation-actif.dto';

@Injectable()
export class AffectationActifService {
  constructor(
    @InjectRepository(AffectationActif)
    private readonly repository: Repository<AffectationActif>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateAffectationActifDto) {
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
