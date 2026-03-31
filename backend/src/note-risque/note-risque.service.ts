import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NoteRisque } from './note-risque.entity';
import { CreateNoteRisqueDto } from './create-note-risque.dto';

@Injectable()
export class NoteRisqueService {
  constructor(
    @InjectRepository(NoteRisque)
    private readonly repository: Repository<NoteRisque>,
  ) {}

  findAll() {
    return this.repository.find({ relations: ['menace'] });
  }

  findByEvaluation(evaluationId: string) {
    return this.repository.find({
      where: { evaluationId },
      relations: ['menace'],
      order: { dateNote: 'DESC' },
    });
  }

  findOne(id: string) {
    return this.repository.findOne({ where: { id }, relations: ['menace'] });
  }

  create(createDto: CreateNoteRisqueDto) {
    const niveauRisque = (createDto.probabilite || 0) * (createDto.impact || 0);
    let niveauRisqueLabel = 'Faible';
    if (niveauRisque >= 20) niveauRisqueLabel = 'Critique';
    else if (niveauRisque >= 12) niveauRisqueLabel = 'Élevé';
    else if (niveauRisque >= 6) niveauRisqueLabel = 'Modéré';

    const entity = this.repository.create({
      ...createDto,
      niveauRisque,
      niveauRisqueLabel,
      dateNote: new Date(),
    } as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    if (updateDto.probabilite !== undefined && updateDto.impact !== undefined) {
      updateDto.niveauRisque = updateDto.probabilite * updateDto.impact;
      if (updateDto.niveauRisque >= 20) updateDto.niveauRisqueLabel = 'Critique';
      else if (updateDto.niveauRisque >= 12) updateDto.niveauRisqueLabel = 'Élevé';
      else if (updateDto.niveauRisque >= 6) updateDto.niveauRisqueLabel = 'Modéré';
      else updateDto.niveauRisqueLabel = 'Faible';
    }
    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }
}
