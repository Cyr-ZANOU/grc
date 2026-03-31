import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActionIncident } from './action-incident.entity';
import { CreateActionIncidentDto } from './create-action-incident.dto';

@Injectable()
export class ActionIncidentService {
  constructor(
    @InjectRepository(ActionIncident)
    private readonly repository: Repository<ActionIncident>,
  ) {}

  findAll() {
    return this.repository.find({ relations: ['incident'], order: { dateCreation: 'DESC' } });
  }

  findByIncident(incidentId: string) {
    return this.repository.find({
      where: { incidentId },
      order: { dateCreation: 'ASC' },
    });
  }

  findOne(id: string) {
    return this.repository.findOne({ where: { id }, relations: ['incident'] });
  }

  create(createDto: CreateActionIncidentDto) {
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    if (updateDto.statut === 'TERMINEE' && !updateDto.dateRealisation) {
      updateDto.dateRealisation = new Date();
    }
    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }
}
