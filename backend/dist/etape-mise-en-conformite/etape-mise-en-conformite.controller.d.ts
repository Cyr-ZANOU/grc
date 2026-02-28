import { EtapeMiseEnConformiteService } from './etape-mise-en-conformite.service';
import { EtapeMiseEnConformite } from './etape-mise-en-conformite.entity';
import { CreateEtapeMiseEnConformiteDto } from './create-etape-mise-en-conformite.dto';
export declare class EtapeMiseEnConformiteController {
    private readonly service;
    constructor(service: EtapeMiseEnConformiteService);
    create(createDto: CreateEtapeMiseEnConformiteDto): Promise<EtapeMiseEnConformite[]>;
    findAll(): Promise<EtapeMiseEnConformite[]>;
    findOne(id: string): Promise<EtapeMiseEnConformite | null>;
    update(id: string, updateDto: any): Promise<EtapeMiseEnConformite | null>;
    remove(id: string): Promise<void>;
}
