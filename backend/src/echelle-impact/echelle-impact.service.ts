import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EchelleImpact } from './echelle-impact.entity';
import { CreateEchelleImpactDto } from './create-echelle-impact.dto';

@Injectable()
export class EchelleImpactService {
  constructor(
    @InjectRepository(EchelleImpact)
    private readonly repository: Repository<EchelleImpact>,
  ) {}

  findAll() {
    return this.repository.find({ order: { valeur: 'ASC' } });
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateEchelleImpactDto) {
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
