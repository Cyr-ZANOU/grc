import { Repository } from 'typeorm';
import { EtapeMiseEnConformite } from './etape-mise-en-conformite.entity';
import { CreateEtapeMiseEnConformiteDto } from './create-etape-mise-en-conformite.dto';
export declare class EtapeMiseEnConformiteService {
    private readonly repository;
    constructor(repository: Repository<EtapeMiseEnConformite>);
    findAll(): Promise<EtapeMiseEnConformite[]>;
    findOne(id: string): Promise<EtapeMiseEnConformite | null>;
    create(createDto: CreateEtapeMiseEnConformiteDto): Promise<EtapeMiseEnConformite[]>;
    update(id: string, updateDto: any): Promise<EtapeMiseEnConformite | null>;
    remove(id: string): Promise<void>;
}
