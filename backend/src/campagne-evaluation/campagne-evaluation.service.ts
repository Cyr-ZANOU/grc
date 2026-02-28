import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CampagneEvaluation } from './campagne-evaluation.entity';
import { CreateCampagneEvaluationDto } from './create-campagne-evaluation.dto';

@Injectable()
export class CampagneEvaluationService {
  constructor(
    @InjectRepository(CampagneEvaluation)
    private readonly repository: Repository<CampagneEvaluation>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateCampagneEvaluationDto) {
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
