import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CampagneEvaluation } from './campagne-evaluation.entity';

@Injectable()
export class CampagneEvaluationService {
    constructor(
        @InjectRepository(CampagneEvaluation)
        private readonly campagneRepository: Repository<CampagneEvaluation>,
    ) { }

    create(createDto: Partial<CampagneEvaluation>) {
        const etape = this.campagneRepository.create(createDto);
        return this.campagneRepository.save(etape);
    }

    findAll() {
        return this.campagneRepository.find();
    }

    findOne(id: string) {
        return this.campagneRepository.findOne({ where: { id } });
    }

    async update(id: string, updateDto: Partial<CampagneEvaluation>) {
        const etape = await this.findOne(id);
        if (!etape) {
            throw new NotFoundException(`Campagne #${id} non trouvée`);
        }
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
