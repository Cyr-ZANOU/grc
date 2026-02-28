import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActifInformationnel } from './actif-informationnel.entity';
import { CreateActifInformationnelDto } from './create-actif-informationnel.dto';

@Injectable()
export class ActifInformationnelService {
  constructor(
    @InjectRepository(ActifInformationnel)
    private readonly repository: Repository<ActifInformationnel>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: CreateActifInformationnelDto) {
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
