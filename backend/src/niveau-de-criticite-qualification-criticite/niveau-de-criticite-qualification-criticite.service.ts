import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NiveauDeCriticiteQualificationCriticite } from './niveau-de-criticite-qualification-criticite.entity';
import { CreateNiveauDeCriticiteQualificationCriticiteDto } from './create-niveau-de-criticite-qualification-criticite.dto';

@Injectable()
export class NiveauDeCriticiteQualificationCriticiteService {
  constructor(
    @InjectRepository(NiveauDeCriticiteQualificationCriticite)
    private readonly repository: Repository<NiveauDeCriticiteQualificationCriticite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateNiveauDeCriticiteQualificationCriticiteDto) {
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
