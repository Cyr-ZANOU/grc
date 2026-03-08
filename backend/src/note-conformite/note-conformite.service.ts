import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NoteConformite } from './note-conformite.entity';
import { CreateNoteConformiteDto } from './create-note-conformite.dto';

@Injectable()
export class NoteConformiteService {
  constructor(
    @InjectRepository(NoteConformite)
    private readonly repository: Repository<NoteConformite>,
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

  create(createDto: CreateNoteConformiteDto) {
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
