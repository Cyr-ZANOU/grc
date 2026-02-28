import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { CreateEvaluationCriticiteDto } from './create-evaluation-criticite.dto';

@Injectable()
export class EvaluationCriticiteService {
  constructor(
    @InjectRepository(EvaluationCriticite)
    private readonly repository: Repository<EvaluationCriticite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateEvaluationCriticiteDto) {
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
