import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CampagneEvaluation } from './campagne-evaluation.entity';
import { StatutCampagne } from '../common/enums/statut-campagne.enum';

@Injectable()
export class CampagneEvaluationService {
    constructor(
        @InjectRepository(CampagneEvaluation)
        private readonly campagneRepository: Repository<CampagneEvaluation>,
    ) { }

    async verifierValiditeCampagne(statut: string, dateFinStr?: Date | string, idExclude?: string) {
        if (statut === StatutCampagne.EN_COURS) {
            const qb = this.campagneRepository.createQueryBuilder('c')
                .where('c.statut = :statut', { statut: StatutCampagne.EN_COURS });
            if (idExclude) {
                qb.andWhere('c.id != :id', { id: idExclude });
            }
            const existCampagne = await qb.getOne();
            if (existCampagne) {
                throw new BadRequestException("Une autre campagne est déjà En Cours. Veuillez la terminer ou l'annuler avant d'en lancer ou d'en rouvrir une autre.");
            }
        }

        if (dateFinStr && (statut === StatutCampagne.EN_COURS || !statut)) {
            const dateFin = new Date(dateFinStr);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (dateFin < today) {
                throw new BadRequestException("La date de fin ne peut pas être dans le passé.");
            }
        }
    }

    async create(createDto: Partial<CampagneEvaluation>) {
        await this.verifierValiditeCampagne(createDto.statut || StatutCampagne.EN_COURS, createDto.dateFin);
        const etape = this.campagneRepository.create(createDto);
        return this.campagneRepository.save(etape);
    }

    findAll() {
        return this.campagneRepository.find({ order: { dateDebut: 'DESC' } });
    }

    findOne(id: string) {
        return this.campagneRepository.findOne({ where: { id } });
    }

    async update(id: string, updateDto: Partial<CampagneEvaluation>) {
        const etape = await this.findOne(id);
        if (!etape) {
            throw new NotFoundException(`Campagne #${id} non trouvée`);
        }

        const futurStatut = updateDto.statut || etape.statut;
        const futurDateFin = updateDto.dateFin || etape.dateFin;

        await this.verifierValiditeCampagne(futurStatut, futurDateFin, id);

        const updated = Object.assign(etape, updateDto);
        return this.campagneRepository.save(updated);
    }

    async remove(id: string) {
        const etape = await this.findOne(id);
        if (!etape) {
            throw new NotFoundException(`Campagne #${id} non trouvée`);
        }
        return this.campagneRepository.remove(etape);
    }
}
