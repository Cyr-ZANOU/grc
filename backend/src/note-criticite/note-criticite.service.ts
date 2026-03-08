import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NoteCriticite } from './note-criticite.entity';
import { CreateNoteCriticiteDto } from './create-note-criticite.dto';

@Injectable()
export class NoteCriticiteService {
  constructor(
    @InjectRepository(NoteCriticite)
    private readonly repository: Repository<NoteCriticite>,
  ) { }

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  findByEvaluationId(evaluationId: string) {
    return this.repository.find({
      where: { evaluationId },
      relations: ['niveauQualification', 'niveauQualification.qualification']
    });
  }

  create(createDto: CreateNoteCriticiteDto) {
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
