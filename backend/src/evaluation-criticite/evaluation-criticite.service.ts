import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { CreateEvaluationCriticiteDto } from './create-evaluation-criticite.dto';
import { NoteCriticite } from '../note-criticite/note-criticite.entity';
import { QualificationCriticite } from '../qualification-criticite/qualification-criticite.entity';
import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';

@Injectable()
export class EvaluationCriticiteService {
  constructor(
    @InjectRepository(EvaluationCriticite)
    private readonly repository: Repository<EvaluationCriticite>,
    @InjectRepository(NoteCriticite)
    private readonly noteRepository: Repository<NoteCriticite>,
    @InjectRepository(QualificationCriticite)
    private readonly qualificationRepository: Repository<QualificationCriticite>,
  ) { }

  findAll() {
    return this.repository.find();
  }

  async findByActif(actifId: string) {
    const evaluations = await this.repository.find({
      where: { actifId },
      relations: ['campagne'],
      order: { dateEvaluation: 'DESC' }
    });

    const totalQualifications = await this.qualificationRepository.count();

    return Promise.all(evaluations.map(async (evalItem) => {
      const noteCount = await this.noteRepository.count({ where: { evaluationId: evalItem.id } });
      return {
        ...evalItem,
        progression: totalQualifications > 0 ? Math.round((noteCount / totalQualifications) * 100) : 0,
        noteCount,
        totalQualifications
      };
    }));
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  async create(createDto: CreateEvaluationCriticiteDto) {
    if (createDto.actifId && createDto.campagneId) {
      const existing = await this.repository.findOne({
        where: { actifId: createDto.actifId, campagneId: createDto.campagneId }
      });
      if (existing) {
        throw new BadRequestException("Une évaluation de criticité existe déjà pour cet actif dans cette campagne.");
      }
    }
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    if (updateDto.statut === StatutEvaluation.A_VALIDER || updateDto.statut === StatutEvaluation.VALIDEE) {
      // Find all related notes
      const notes = await this.noteRepository.find({ where: { evaluationId: id } });
      const totalQualifications = await this.qualificationRepository.count();

      if (notes.length < totalQualifications) {
        throw new BadRequestException(`Impossible de valider : l'évaluation est incomplète. (${notes.length}/${totalQualifications} notes saisies)`);
      }

      if (notes.length === 0) {
        throw new BadRequestException("Impossible de valider : l'évaluation ne contient aucune note.");
      }

      const missingValues = notes.filter(n => n.valeur === null || n.valeur === undefined);
      if (missingValues.length > 0) {
        throw new BadRequestException("Impossible de valider : toutes les notes de criticité doivent avoir une valeur.");
      }
    }

    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }

  async saveNote(dto: { actifId: string; campagneId: string; qualificationId: string; niveauQualificationId: string; valeur: number }) {
    let evaluation = await this.repository.findOne({
      where: { actifId: dto.actifId, campagneId: dto.campagneId }
    });

    if (!evaluation) {
      evaluation = this.repository.create({
        actifId: dto.actifId,
        campagneId: dto.campagneId,
        statut: StatutEvaluation.EN_COURS,
        dateEvaluation: new Date()
      });
      evaluation = await this.repository.save(evaluation);
    }

    const existingNotes = await this.noteRepository.find({
      where: { evaluationId: evaluation.id },
      relations: ['niveauQualification', 'niveauQualification.qualification']
    });

    let targetNote = existingNotes.find(n =>
      n.niveauQualification?.qualification?.id === dto.qualificationId ||
      n.niveauQualification?.qualificationCriticiteId === dto.qualificationId
    );

    if (targetNote) {
      targetNote.valeur = dto.valeur;
      targetNote.dateNote = new Date();
      // TypeORM can sometimes update relations by passing an object with id
      const updatedNote = {
        ...targetNote,
        niveauQualification: { id: dto.niveauQualificationId }
      }
      await this.noteRepository.save(updatedNote);
    } else {
      const newNote = this.noteRepository.create({
        evaluationId: evaluation.id,
        valeur: dto.valeur,
        dateNote: new Date(),
        niveauQualification: { id: dto.niveauQualificationId } as any
      });
      await this.noteRepository.save(newNote);
    }

    return evaluation;
  }
}
