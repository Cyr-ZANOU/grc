import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CommentaireValidation } from './commentaire-validation.entity';
import { CreateCommentaireValidationDto } from './create-commentaire-validation.dto';

@Injectable()
export class CommentaireValidationService {
  constructor(
    @InjectRepository(CommentaireValidation)
    private readonly repository: Repository<CommentaireValidation>,
  ) {}

  findAll() {
    return this.repository.find({
      order: { dateAction: 'DESC' },
    });
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  findByEntite(entiteType: string, entiteId: string) {
    return this.repository.find({
      where: { entiteType, entiteId },
      order: { dateAction: 'ASC' },
    });
  }

  async getHistorique(entiteType: string, entiteId: string) {
    const entries = await this.repository.find({
      where: { entiteType, entiteId },
      order: { dateAction: 'ASC' },
    });

    return entries.map((entry) => ({
      id: entry.id,
      action: entry.action,
      commentaire: entry.commentaire,
      auteur: entry.auteur,
      dateAction: entry.dateAction,
      label: this.formatActionLabel(entry.action),
    }));
  }

  private formatActionLabel(action: string): string {
    const labels: Record<string, string> = {
      SOUMIS: 'Soumis pour validation',
      APPROUVE: 'Approuvé',
      REJETE: 'Rejeté',
      COMMENTAIRE: 'Commentaire',
      DEMANDE_REVISION: 'Demande de révision',
    };
    return labels[action] || action;
  }

  create(createDto: CreateCommentaireValidationDto) {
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
