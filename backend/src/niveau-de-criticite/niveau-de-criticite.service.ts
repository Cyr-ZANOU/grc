import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NiveauDeCriticite } from './niveau-de-criticite.entity';
import { CreateNiveauDeCriticiteDto } from './create-niveau-de-criticite.dto';

@Injectable()
export class NiveauDeCriticiteService {
  constructor(
    @InjectRepository(NiveauDeCriticite)
    private readonly repository: Repository<NiveauDeCriticite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateNiveauDeCriticiteDto) {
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
