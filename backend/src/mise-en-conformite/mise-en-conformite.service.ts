import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MiseEnConformite } from './mise-en-conformite.entity';
import { CreateMiseEnConformiteDto } from './create-mise-en-conformite.dto';
import { EtapeMiseEnConformite } from '../etape-mise-en-conformite/etape-mise-en-conformite.entity';
import { EvaluationConformite } from '../evaluation-conformite/evaluation-conformite.entity';
import { NoteConformite } from '../note-conformite/note-conformite.entity';
import { NiveauConformite } from '../niveau-conformite/niveau-conformite.entity';
import { EtapeMesureDeConformite } from '../etape-mesure-de-conformite/etape-mesure-de-conformite.entity';
import { StatutMiseEnConformite } from '../common/enums/statut-mise-en-conformite.enum';

@Injectable()
export class MiseEnConformiteService {
  constructor(
    @InjectRepository(MiseEnConformite)
    private readonly repository: Repository<MiseEnConformite>,
    @InjectRepository(EtapeMiseEnConformite)
    private readonly etapeRepository: Repository<EtapeMiseEnConformite>,
    @InjectRepository(EvaluationConformite)
    private readonly evaluationRepository: Repository<EvaluationConformite>,
    @InjectRepository(NoteConformite)
    private readonly noteRepository: Repository<NoteConformite>,
    @InjectRepository(NiveauConformite)
    private readonly niveauRepository: Repository<NiveauConformite>,
    @InjectRepository(EtapeMesureDeConformite)
    private readonly etapeMesureRepository: Repository<EtapeMesureDeConformite>,
  ) {}

  findAll() {
    return this.repository.find({ relations: ['etapes', 'etapes.mesureDeConformite'] });
  }

  findOne(id: string) {
    return this.repository.findOne({
      where: { id },
      relations: ['etapes', 'etapes.mesureDeConformite', 'etapes.etapeMesureDeConformite'],
    });
  }

  async findByActif(actifId: string) {
    return this.repository.find({
      where: { actifId },
      relations: ['evaluationConformite', 'etapes', 'etapes.mesureDeConformite', 'etapes.etapeMesureDeConformite'],
      order: { dateCible: 'DESC' },
    });
  }

  async findByEvaluation(evaluationConformiteId: string) {
    const plan = await this.repository.findOne({
      where: { evaluationConformiteId },
      relations: ['etapes', 'etapes.mesureDeConformite', 'etapes.etapeMesureDeConformite'],
    });

    if (plan) {
      // Calculer le taux de mise en conformité
      const total = plan.etapes?.length || 0;
      const validees = plan.etapes?.filter((e: any) => e.statut === StatutMiseEnConformite.VALIDEE).length || 0;
      const aValider = plan.etapes?.filter((e: any) => e.statut === StatutMiseEnConformite.A_VALIDER).length || 0;
      (plan as any).tauxMiseEnConformite = total > 0 ? Math.round((validees / total) * 100) : 0;
      (plan as any).etapesValidees = validees;
      (plan as any).etapesAValider = aValider;
      (plan as any).etapesTotal = total;
    }

    return plan;
  }

  create(createDto: CreateMiseEnConformiteDto) {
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

  /**
   * Initialise la mise en conformité à partir d'une évaluation validée.
   * Identifie les qualifications qui n'ont pas atteint le score requis,
   * puis liste les mesures associées avec leurs étapes.
   */
  async initFromEvaluation(evaluationConformiteId: string, actifId: string) {
    // Vérifier si un plan existe déjà pour cette évaluation
    const existing = await this.repository.findOne({ where: { evaluationConformiteId } });
    if (existing) {
      return this.findByEvaluation(evaluationConformiteId);
    }

    // Récupérer l'évaluation
    const evaluation = await this.evaluationRepository.findOneBy({ id: evaluationConformiteId });
    if (!evaluation) {
      throw new BadRequestException("Évaluation introuvable.");
    }

    // Récupérer toutes les notes avec leurs qualifications et mesures
    const notes = await this.noteRepository.find({
      where: { evaluationId: evaluationConformiteId },
      relations: [
        'niveauQualification',
        'niveauQualification.qualification',
        'niveauQualification.qualification.mesureDeConformite',
        'niveauQualification.niveau',
      ],
    });

    // Récupérer le niveau max pour déterminer le seuil
    const niveaux = await this.niveauRepository.find();
    const maxNiveau = niveaux.reduce((max, n) => Math.max(max, n.valeur || 0), 0);
    // Seuil de conformité : 65% du niveau max
    const seuilValeur = maxNiveau * 0.65;

    // Identifier les qualifications en échec et leurs mesures
    const mesuresEnEchec = new Map<string, { mesureId: string; mesureNom: string; qualificationsEchouees: { question: string; valeur: number }[] }>();

    for (const note of notes) {
      if (note.valeur < seuilValeur) {
        const qualification = note.niveauQualification?.qualification;
        const mesure = qualification?.mesureDeConformite;

        if (mesure) {
          if (!mesuresEnEchec.has(mesure.id)) {
            mesuresEnEchec.set(mesure.id, {
              mesureId: mesure.id,
              mesureNom: mesure.name,
              qualificationsEchouees: [],
            });
          }
          mesuresEnEchec.get(mesure.id)!.qualificationsEchouees.push({
            question: qualification.questions || 'Qualification',
            valeur: note.valeur,
          });
        }
      }
    }

    if (mesuresEnEchec.size === 0) {
      throw new BadRequestException("Toutes les qualifications sont conformes. Aucune mise en conformité nécessaire.");
    }

    // Créer le plan de mise en conformité
    const plan = this.repository.create({
      actifId,
      evaluationConformiteId,
      description: `Plan de mise en conformité - ${mesuresEnEchec.size} mesure(s) à traiter`,
      statut: StatutMiseEnConformite.EN_COURS,
    });
    const savedPlan = await this.repository.save(plan);

    // Pour chaque mesure en échec, récupérer ses étapes et les copier
    for (const [mesureId, mesureData] of mesuresEnEchec) {
      const etapesMesure = await this.etapeMesureRepository.find({
        where: { mesureDeConformite: { id: mesureId } },
        order: { name: 'ASC' },
      });

      if (etapesMesure.length > 0) {
        for (let i = 0; i < etapesMesure.length; i++) {
          const etapeMesure = etapesMesure[i];
          const etape = this.etapeRepository.create({
            miseEnConformiteId: savedPlan.id,
            mesureDeConformiteId: mesureId,
            etapeMesureDeConformiteId: etapeMesure.id,
            description: etapeMesure.description || etapeMesure.name,
            ordre: i + 1,
            statut: StatutMiseEnConformite.EN_COURS,
          });
          await this.etapeRepository.save(etape);
        }
      } else {
        // Si la mesure n'a pas d'étapes définies, créer une étape par défaut
        const etape = this.etapeRepository.create({
          miseEnConformiteId: savedPlan.id,
          mesureDeConformiteId: mesureId,
          description: `Mettre en conformité : ${mesureData.mesureNom}`,
          ordre: 1,
          statut: StatutMiseEnConformite.EN_COURS,
        });
        await this.etapeRepository.save(etape);
      }
    }

    return this.findByEvaluation(savedPlan.evaluationConformiteId);
  }

  /**
   * Soumettre la preuve d'une étape (EN_COURS → A_VALIDER)
   */
  async soumettrePreuve(etapeId: string, file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException("Un fichier de preuve est obligatoire.");
    }

    const etape = await this.etapeRepository.findOne({
      where: { id: etapeId },
      relations: ['miseEnConformite'],
    });
    if (!etape) throw new BadRequestException("Étape introuvable.");

    if (etape.statut !== StatutMiseEnConformite.EN_COURS) {
      throw new BadRequestException("Cette étape a déjà une preuve soumise ou est déjà validée.");
    }

    etape.statut = StatutMiseEnConformite.A_VALIDER;
    etape.preuve = file.filename;
    await this.etapeRepository.save(etape);

    return this.findByEvaluation(etape.miseEnConformite.evaluationConformiteId);
  }

  /**
   * Valider une étape soumise (A_VALIDER → VALIDEE)
   */
  async validerEtape(etapeId: string) {
    const etape = await this.etapeRepository.findOne({
      where: { id: etapeId },
      relations: ['miseEnConformite'],
    });
    if (!etape) throw new BadRequestException("Étape introuvable.");

    if (etape.statut !== StatutMiseEnConformite.A_VALIDER) {
      throw new BadRequestException("Cette étape doit d'abord avoir une preuve soumise avant d'être validée.");
    }

    etape.statut = StatutMiseEnConformite.VALIDEE;
    etape.dateRealisation = new Date();
    await this.etapeRepository.save(etape);

    // Vérifier si toutes les étapes du plan sont validées
    const allEtapes = await this.etapeRepository.find({
      where: { miseEnConformiteId: etape.miseEnConformiteId },
    });
    const allDone = allEtapes.every(e => e.statut === StatutMiseEnConformite.VALIDEE);

    if (allDone) {
      await this.repository.update(etape.miseEnConformiteId, {
        statut: StatutMiseEnConformite.TERMINEE,
        dateRealisation: new Date(),
      });
    }

    return this.findByEvaluation(etape.miseEnConformite.evaluationConformiteId);
  }
}
