import { EtapeMesureDeConformiteService } from './etape-mesure-de-conformite.service';
import { EtapeMesureDeConformite } from './etape-mesure-de-conformite.entity';
import { CreateEtapeMesureDeConformiteDto } from './create-etape-mesure-de-conformite.dto';
export declare class EtapeMesureDeConformiteController {
    private readonly service;
    constructor(service: EtapeMesureDeConformiteService);
    create(createDto: CreateEtapeMesureDeConformiteDto): Promise<EtapeMesureDeConformite[]>;
    findAll(): Promise<EtapeMesureDeConformite[]>;
    findOne(id: string): Promise<EtapeMesureDeConformite | null>;
    update(id: string, updateDto: any): Promise<EtapeMesureDeConformite | null>;
    remove(id: string): Promise<void>;
}
