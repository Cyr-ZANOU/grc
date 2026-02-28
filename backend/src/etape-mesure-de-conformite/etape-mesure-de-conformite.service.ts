import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EtapeMesureDeConformite } from './etape-mesure-de-conformite.entity';
import { CreateEtapeMesureDeConformiteDto } from './create-etape-mesure-de-conformite.dto';

@Injectable()
export class EtapeMesureDeConformiteService {
  constructor(
    @InjectRepository(EtapeMesureDeConformite)
    private readonly repository: Repository<EtapeMesureDeConformite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateEtapeMesureDeConformiteDto) {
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
