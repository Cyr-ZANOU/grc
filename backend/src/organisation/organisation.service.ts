import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organisation } from './organisation.entity';
import { CreateOrganisationDto } from './create-organisation.dto';

@Injectable()
export class OrganisationService {
  constructor(
    @InjectRepository(Organisation)
    private readonly repository: Repository<Organisation>,
  ) {}

  findAll() {
    return this.repository.find({ relations: ['parent', 'children'] });
  }

  findOne(id: string) {
    return this.repository.findOne({ where: { id }, relations: ['parent', 'children'] });
  }

  create(createDto: CreateOrganisationDto) {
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
