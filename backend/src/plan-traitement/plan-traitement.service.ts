import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlanTraitement } from './plan-traitement.entity';
import { CreatePlanTraitementDto } from './create-plan-traitement.dto';

@Injectable()
export class PlanTraitementService {
  constructor(
    @InjectRepository(PlanTraitement)
    private readonly repository: Repository<PlanTraitement>,
  ) {}

  findAll() {
    return this.repository.find({ relations: ['noteRisque', 'noteRisque.menace'] });
  }

  findByNoteRisque(noteRisqueId: string) {
    return this.repository.find({
      where: { noteRisqueId },
      relations: ['noteRisque', 'noteRisque.menace'],
    });
  }

  findOne(id: string) {
    return this.repository.findOne({
      where: { id },
      relations: ['noteRisque', 'noteRisque.menace'],
    });
  }

  create(createDto: CreatePlanTraitementDto) {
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
