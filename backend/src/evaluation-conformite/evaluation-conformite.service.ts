import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { CreateEvaluationConformiteDto } from './create-evaluation-conformite.dto';

@Injectable()
export class EvaluationConformiteService {
  constructor(
    @InjectRepository(EvaluationConformite)
    private readonly repository: Repository<EvaluationConformite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateEvaluationConformiteDto) {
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
