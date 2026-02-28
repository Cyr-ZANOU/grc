import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MiseEnConformite } from './mise-en-conformite.entity';
import { CreateMiseEnConformiteDto } from './create-mise-en-conformite.dto';

@Injectable()
export class MiseEnConformiteService {
  constructor(
    @InjectRepository(MiseEnConformite)
    private readonly repository: Repository<MiseEnConformite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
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
}
