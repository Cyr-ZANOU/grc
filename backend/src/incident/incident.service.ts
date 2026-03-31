import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incident } from './incident.entity';
import { CreateIncidentDto } from './create-incident.dto';
import { StatutIncident } from '../common/enums/statut-incident.enum';

@Injectable()
export class IncidentService {
  constructor(
    @InjectRepository(Incident)
    private readonly repository: Repository<Incident>,
  ) {}

  findAll() {
    return this.repository.find({
      order: { dateDeclaration: 'DESC' },
    });
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  findByActif(actifId: string) {
    return this.repository.find({
      where: { actifId },
      order: { dateDeclaration: 'DESC' },
    });
  }

  findByStatut(statut: StatutIncident) {
    return this.repository.find({
      where: { statut },
      order: { dateDeclaration: 'DESC' },
    });
  }

  async stats() {
    const all = await this.repository.find();
    let declares = 0, enCours = 0, escalades = 0, resolus = 0, clos = 0;
    let critiques = 0, majeurs = 0, moderes = 0, mineurs = 0;

    for (const inc of all) {
      switch (inc.statut) {
        case StatutIncident.DECLARE: declares++; break;
        case StatutIncident.EN_COURS: enCours++; break;
        case StatutIncident.ESCALADE: escalades++; break;
        case StatutIncident.RESOLU: resolus++; break;
        case StatutIncident.CLOS: clos++; break;
      }
      switch (inc.severite) {
        case 'CRITIQUE': critiques++; break;
        case 'MAJEUR': majeurs++; break;
        case 'MODERE': moderes++; break;
        case 'MINEUR': mineurs++; break;
      }
    }

    return {
      total: all.length,
      declares, enCours, escalades, resolus, clos,
      ouverts: declares + enCours + escalades,
      critiques, majeurs, moderes, mineurs,
    };
  }

  create(createDto: CreateIncidentDto) {
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    // Auto-set dates based on status transitions
    if (updateDto.statut === StatutIncident.RESOLU && !updateDto.dateResolution) {
      updateDto.dateResolution = new Date();
    }
    if (updateDto.statut === StatutIncident.CLOS && !updateDto.dateCloture) {
      updateDto.dateCloture = new Date();
    }
    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }
}
