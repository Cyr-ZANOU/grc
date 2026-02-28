import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EtapeMiseEnConformite } from './etape-mise-en-conformite.entity';
import { CreateEtapeMiseEnConformiteDto } from './create-etape-mise-en-conformite.dto';

@Injectable()
export class EtapeMiseEnConformiteService {
  constructor(
    @InjectRepository(EtapeMiseEnConformite)
    private readonly repository: Repository<EtapeMiseEnConformite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateEtapeMiseEnConformiteDto) {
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
