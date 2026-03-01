import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NiveauConformite } from './niveau-conformite.entity';

@Injectable()
export class NiveauConformiteService {
    constructor(
        @InjectRepository(NiveauConformite)
        private repo: Repository<NiveauConformite>,
    ) { }
    findAll() { return this.repo.find(); }
    findOne(id: string) { return this.repo.findOne({ where: { id } }); }
    create(data: any) { return this.repo.save(data); }
    update(id: string, data: any) { return this.repo.update(id, data); }
    remove(id: string) { return this.repo.delete(id); }
}
