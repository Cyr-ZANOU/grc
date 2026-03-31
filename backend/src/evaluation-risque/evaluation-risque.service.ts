import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EvaluationRisque } from './evaluation-risque.entity';
import { CreateEvaluationRisqueDto } from './create-evaluation-risque.dto';
import { NoteRisque } from '../note-risque/note-risque.entity';
import { Menace } from '../menace/menace.entity';
import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';

@Injectable()
export class EvaluationRisqueService {
  constructor(
    @InjectRepository(EvaluationRisque)
    private readonly repository: Repository<EvaluationRisque>,
    @InjectRepository(NoteRisque)
    private readonly noteRepository: Repository<NoteRisque>,
    @InjectRepository(Menace)
    private readonly menaceRepository: Repository<Menace>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  async findByActif(actifId: string) {
    const evaluations = await this.repository.find({
      where: { actifId },
      relations: ['campagne'],
      order: { dateEvaluation: 'DESC' },
    });

    const totalMenaces = await this.menaceRepository.count();

    return Promise.all(
      evaluations.map(async (evalItem) => {
        const noteCount = await this.noteRepository.count({
          where: { evaluationId: evalItem.id },
        });

        return {
          ...evalItem,
          progression:
            totalMenaces > 0
              ? Math.round((noteCount / totalMenaces) * 100)
              : 0,
          noteCount,
          totalMenaces,
        };
      }),
    );
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  async create(createDto: CreateEvaluationRisqueDto) {
    if (createDto.actifId && createDto.campagneId) {
      const existing = await this.repository.findOne({
        where: { actifId: createDto.actifId, campagneId: createDto.campagneId },
      });
      if (existing) {
        throw new BadRequestException(
          "Une évaluation de risque existe déjà pour cet actif dans cette campagne.",
        );
      }
    }
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    if (
      updateDto.statut === StatutEvaluation.A_VALIDER ||
      updateDto.statut === StatutEvaluation.VALIDEE
    ) {
      const notes = await this.noteRepository.find({
        where: { evaluationId: id },
      });
      const totalMenaces = await this.menaceRepository.count();

      if (notes.length < totalMenaces) {
        throw new BadRequestException(
          `Impossible de valider : l'évaluation est incomplète. (${notes.length}/${totalMenaces} notes saisies)`,
        );
      }

      if (updateDto.statut === StatutEvaluation.VALIDEE) {
        const scores = await this.calculateAndSaveScores(id);
        Object.assign(updateDto, scores);
      }
    }

    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async calculateAndSaveScores(evaluationId: string) {
    const notes = await this.noteRepository.find({
      where: { evaluationId },
    });

    if (notes.length === 0) return {};

    let totalRisque = 0;
    let nombreCritiques = 0;
    let nombreEleves = 0;
    let nombreModeres = 0;
    let nombreFaibles = 0;

    for (const note of notes) {
      const niveau = note.niveauRisque || (note.probabilite * note.impact);
      totalRisque += niveau;

      if (niveau >= 20) nombreCritiques++;
      else if (niveau >= 12) nombreEleves++;
      else if (niveau >= 6) nombreModeres++;
      else nombreFaibles++;
    }

    const scoreGlobal = Math.round((totalRisque / notes.length) * 100) / 100;

    let niveauRisque = 'Faible';
    if (scoreGlobal >= 20) niveauRisque = 'Critique';
    else if (scoreGlobal >= 12) niveauRisque = 'Élevé';
    else if (scoreGlobal >= 6) niveauRisque = 'Modéré';

    const result = {
      scoreGlobal,
      niveauRisque,
      nombreRisquesCritiques: nombreCritiques,
      nombreRisquesEleves: nombreEleves,
      nombreRisquesModeres: nombreModeres,
      nombreRisquesFaibles: nombreFaibles,
    };

    await this.repository.update(evaluationId, result as any);
    return result;
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }

  async saveNote(dto: {
    actifId: string;
    campagneId: string;
    menaceId: string;
    probabilite: number;
    impact: number;
    commentaire?: string;
  }) {
    let evaluation = await this.repository.findOne({
      where: { actifId: dto.actifId, campagneId: dto.campagneId },
    });

    if (!evaluation) {
      evaluation = this.repository.create({
        actifId: dto.actifId,
        campagneId: dto.campagneId,
        statut: StatutEvaluation.EN_COURS,
        dateEvaluation: new Date(),
      });
      evaluation = await this.repository.save(evaluation);
    }

    const niveauRisque = dto.probabilite * dto.impact;
    let niveauRisqueLabel = 'Faible';
    if (niveauRisque >= 20) niveauRisqueLabel = 'Critique';
    else if (niveauRisque >= 12) niveauRisqueLabel = 'Élevé';
    else if (niveauRisque >= 6) niveauRisqueLabel = 'Modéré';

    let existingNote = await this.noteRepository.findOne({
      where: { evaluationId: evaluation.id, menaceId: dto.menaceId },
    });

    if (existingNote) {
      existingNote.probabilite = dto.probabilite;
      existingNote.impact = dto.impact;
      existingNote.niveauRisque = niveauRisque;
      existingNote.niveauRisqueLabel = niveauRisqueLabel;
      existingNote.dateNote = new Date();
      existingNote.commentaire = dto.commentaire || existingNote.commentaire;
      await this.noteRepository.save(existingNote);
    } else {
      const newNote = this.noteRepository.create({
        evaluationId: evaluation.id,
        menaceId: dto.menaceId,
        probabilite: dto.probabilite,
        impact: dto.impact,
        niveauRisque,
        niveauRisqueLabel,
        dateNote: new Date(),
        commentaire: dto.commentaire,
      });
      await this.noteRepository.save(newNote);
    }

    return evaluation;
  }
}
