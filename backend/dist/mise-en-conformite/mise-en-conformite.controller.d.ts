import { MiseEnConformiteService } from './mise-en-conformite.service';
import { MiseEnConformite } from './mise-en-conformite.entity';
import { CreateMiseEnConformiteDto } from './create-mise-en-conformite.dto';
export declare class MiseEnConformiteController {
    private readonly service;
    constructor(service: MiseEnConformiteService);
    create(createDto: CreateMiseEnConformiteDto): Promise<MiseEnConformite[]>;
    findAll(): Promise<MiseEnConformite[]>;
    findOne(id: string): Promise<MiseEnConformite | null>;
    update(id: string, updateDto: any): Promise<MiseEnConformite | null>;
    remove(id: string): Promise<void>;
}
