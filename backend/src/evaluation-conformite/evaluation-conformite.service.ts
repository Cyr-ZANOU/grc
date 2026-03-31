import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { CreateEvaluationConformiteDto } from './create-evaluation-conformite.dto';
import { NoteConformite } from '../note-conformite/note-conformite.entity';
import { QualificationConformite } from '../qualification-conformite/qualification-conformite.entity';
import { MesureDeConformite } from '../mesure-de-conformite/mesure-de-conformite.entity';
import { NiveauConformite } from '../niveau-conformite/niveau-conformite.entity';
import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';

@Injectable()
export class EvaluationConformiteService {
  constructor(
    @InjectRepository(EvaluationConformite)
    private readonly repository: Repository<EvaluationConformite>,
    @InjectRepository(NoteConformite)
    private readonly noteRepository: Repository<NoteConformite>,
    @InjectRepository(QualificationConformite)
    private readonly qualificationRepository: Repository<QualificationConformite>,
    @InjectRepository(MesureDeConformite)
    private readonly mesureRepository: Repository<MesureDeConformite>,
    @InjectRepository(NiveauConformite)
    private readonly niveauRepository: Repository<NiveauConformite>,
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

      // Recalculer les scores pour les évaluations validées sans scores
      if (evalItem.statut === StatutEvaluation.VALIDEE && evalItem.scoreGlobal === null) {
        await this.calculateAndSaveScores(evalItem.id);
        const updated = await this.repository.findOne({ where: { id: evalItem.id }, relations: ['campagne'] });
        if (updated) {
          return {
            ...updated,
            progression: totalQualifications > 0 ? Math.round((noteCount / totalQualifications) * 100) : 0,
            noteCount,
            totalQualifications
          };
        }
      }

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

  async create(createDto: CreateEvaluationConformiteDto) {
    if (createDto.actifId && createDto.campagneId) {
      const existing = await this.repository.findOne({
        where: { actifId: createDto.actifId, campagneId: createDto.campagneId }
      });
      if (existing) {
        throw new BadRequestException("Une évaluation de conformité existe déjà pour cet actif dans cette campagne.");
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
        throw new BadRequestException(`Impossible de valider : l'évaluation est incomplète. (${notes.length}/${totalQualifications} notes de conformité saisies)`);
      }

      const missingValues = notes.filter(n => n.valeur === null || n.valeur === undefined);
      if (missingValues.length > 0) {
        throw new BadRequestException("Impossible de valider : toutes les notes de conformité doivent avoir une valeur.");
      }

      // Calculer les scores lors de la validation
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
      relations: ['niveauQualification', 'niveauQualification.qualification', 'niveauQualification.qualification.mesureDeConformite']
    });

    // Récupérer le niveau max pour calculer le pourcentage
    const niveaux = await this.niveauRepository.find();
    const maxNiveau = niveaux.reduce((max, n) => Math.max(max, n.valeur || 0), 0);

    // Récupérer les mesures
    const mesures = await this.mesureRepository.find();

    // Grouper les notes par mesure
    const mesureScores: Record<string, { sum: number; count: number; nom: string }> = {};
    for (const mesure of mesures) {
      mesureScores[mesure.id] = { sum: 0, count: 0, nom: mesure.name };
    }

    let totalSum = 0;
    let totalCount = 0;
    let nonConformites = 0;

    for (const note of notes) {
      const mesureId = note.niveauQualification?.qualification?.mesureDeConformite?.id;
      if (mesureId && mesureScores[mesureId]) {
        mesureScores[mesureId].sum += note.valeur;
        mesureScores[mesureId].count += 1;
      }
      totalSum += note.valeur;
      totalCount += 1;
      // Non conforme = niveau 1 (le plus bas)
      if (note.valeur === 1) nonConformites++;
    }

    const scoreGlobal = totalCount > 0 ? Math.round((totalSum / totalCount) * 100) / 100 : undefined;
    const tauxConformite = (scoreGlobal !== undefined && maxNiveau > 0)
      ? Math.round((scoreGlobal / maxNiveau) * 10000) / 100
      : undefined;

    // Déterminer le niveau de conformité
    let niveauConformite = 'Non Conforme';
    if (tauxConformite !== undefined) {
      if (tauxConformite >= 85) niveauConformite = 'Conforme Avancé';
      else if (tauxConformite >= 65) niveauConformite = 'Conforme';
      else if (tauxConformite >= 40) niveauConformite = 'Partiellement Conforme';
      else niveauConformite = 'Non Conforme';
    }

    // Scores par mesure
    const scoresMesures = Object.entries(mesureScores)
      .filter(([_, v]) => v.count > 0)
      .map(([mesureId, v]) => ({
        mesureId,
        mesureNom: v.nom,
        score: Math.round((v.sum / v.count) * 100) / 100
      }));

    await this.repository.update(evaluationId, {
      scoreGlobal,
      tauxConformite,
      niveauConformite,
      nonConformites,
      scoresMesures
    } as any);

    return { scoreGlobal, tauxConformite, niveauConformite, nonConformites, scoresMesures };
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
      n.niveauQualification?.qualificationConformiteId === dto.qualificationId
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
