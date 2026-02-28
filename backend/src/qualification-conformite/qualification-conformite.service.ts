import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QualificationConformite } from './qualification-conformite.entity';
import { CreateQualificationConformiteDto } from './create-qualification-conformite.dto';

@Injectable()
export class QualificationConformiteService {
  constructor(
    @InjectRepository(QualificationConformite)
    private readonly repository: Repository<QualificationConformite>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateQualificationConformiteDto) {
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
