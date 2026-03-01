import { Repository } from 'typeorm';
import { NiveauDeConformiteQualificationConformite } from './niveau-de-conformite-qualification-conformite.entity';
export declare class NiveauDeConformiteQualificationConformiteService {
    private repo;
    constructor(repo: Repository<NiveauDeConformiteQualificationConformite>);
    findAll(): Promise<NiveauDeConformiteQualificationConformite[]>;
    findOne(id: string): Promise<NiveauDeConformiteQualificationConformite | null>;
    create(data: any): Promise<NiveauDeConformiteQualificationConformite>;
    update(id: string, data: any): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
