import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NiveauDeConformiteQualificationConformite } from './niveau-de-conformite-qualification-conformite.entity';

@Injectable()
export class NiveauDeConformiteQualificationConformiteService {
    constructor(
        @InjectRepository(NiveauDeConformiteQualificationConformite)
        private repo: Repository<NiveauDeConformiteQualificationConformite>,
    ) { }

    findAll() {
        return this.repo.find({ relations: ['qualification', 'niveau'] });
    }

    findOne(id: string) {
        return this.repo.findOne({ where: { id }, relations: ['qualification', 'niveau'] });
    }

    create(data: any) {
        const entity = this.repo.create({
            description: data.description,
            qualification: { id: data.qualificationId },
            niveau: { id: data.niveauId }
        });
        return this.repo.save(entity);
    }

    update(id: string, data: any) {
        const updateData: any = { description: data.description };
        if (data.qualificationId) updateData.qualification = { id: data.qualificationId };
        if (data.niveauId) updateData.niveau = { id: data.niveauId };
        return this.repo.update(id, updateData);
    }

    remove(id: string) {
        return this.repo.delete(id);
    }
}
