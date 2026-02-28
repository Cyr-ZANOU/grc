import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QualificationCriticite } from './qualification-criticite.entity';
import { CreateQualificationCriticiteDto } from './create-qualification-criticite.dto';

@Injectable()
export class QualificationCriticiteService {
  constructor(
    @InjectRepository(QualificationCriticite)
    private readonly repository: Repository<QualificationCriticite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateQualificationCriticiteDto) {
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
