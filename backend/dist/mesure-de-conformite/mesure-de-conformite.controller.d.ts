import { MesureDeConformiteService } from './mesure-de-conformite.service';
import { MesureDeConformite } from './mesure-de-conformite.entity';
import { CreateMesureDeConformiteDto } from './create-mesure-de-conformite.dto';
export declare class MesureDeConformiteController {
    private readonly service;
    constructor(service: MesureDeConformiteService);
    create(createDto: CreateMesureDeConformiteDto): Promise<MesureDeConformite[]>;
    findAll(): Promise<MesureDeConformite[]>;
    findOne(id: string): Promise<MesureDeConformite | null>;
    update(id: string, updateDto: any): Promise<MesureDeConformite | null>;
    remove(id: string): Promise<void>;
}
