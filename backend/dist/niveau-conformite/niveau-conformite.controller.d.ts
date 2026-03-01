import { NiveauConformiteService } from './niveau-conformite.service';
import { CreateNiveauConformiteDto } from './create-niveau-conformite.dto';
export declare class NiveauConformiteController {
    private readonly service;
    constructor(service: NiveauConformiteService);
    create(dto: CreateNiveauConformiteDto): Promise<any>;
    findAll(): Promise<import("./niveau-conformite.entity").NiveauConformite[]>;
    findOne(id: string): Promise<import("./niveau-conformite.entity").NiveauConformite | null>;
    update(id: string, dto: any): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
