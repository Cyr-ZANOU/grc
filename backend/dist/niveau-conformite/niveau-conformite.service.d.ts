import { Repository } from 'typeorm';
import { NiveauConformite } from './niveau-conformite.entity';
export declare class NiveauConformiteService {
    private repo;
    constructor(repo: Repository<NiveauConformite>);
    findAll(): Promise<NiveauConformite[]>;
    findOne(id: string): Promise<NiveauConformite | null>;
    create(data: any): Promise<any>;
    update(id: string, data: any): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
