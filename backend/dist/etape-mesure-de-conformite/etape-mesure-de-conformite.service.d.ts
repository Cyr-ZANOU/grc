import { Repository } from 'typeorm';
import { EtapeMesureDeConformite } from './etape-mesure-de-conformite.entity';
import { CreateEtapeMesureDeConformiteDto } from './create-etape-mesure-de-conformite.dto';
export declare class EtapeMesureDeConformiteService {
    private readonly repository;
    constructor(repository: Repository<EtapeMesureDeConformite>);
    findAll(): Promise<EtapeMesureDeConformite[]>;
    findOne(id: string): Promise<EtapeMesureDeConformite | null>;
    create(createDto: CreateEtapeMesureDeConformiteDto): Promise<EtapeMesureDeConformite[]>;
    update(id: string, updateDto: any): Promise<EtapeMesureDeConformite | null>;
    remove(id: string): Promise<void>;
}
