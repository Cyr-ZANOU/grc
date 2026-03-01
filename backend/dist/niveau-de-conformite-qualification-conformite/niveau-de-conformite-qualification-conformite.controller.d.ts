import { NiveauDeConformiteQualificationConformiteService } from './niveau-de-conformite-qualification-conformite.service';
import { CreateNiveauDeConformiteQualificationConformiteDto } from './create-niveau-de-conformite-qualification-conformite.dto';
export declare class NiveauDeConformiteQualificationConformiteController {
    private readonly service;
    constructor(service: NiveauDeConformiteQualificationConformiteService);
    create(dto: CreateNiveauDeConformiteQualificationConformiteDto): Promise<import("./niveau-de-conformite-qualification-conformite.entity").NiveauDeConformiteQualificationConformite>;
    findAll(): Promise<import("./niveau-de-conformite-qualification-conformite.entity").NiveauDeConformiteQualificationConformite[]>;
    findOne(id: string): Promise<import("./niveau-de-conformite-qualification-conformite.entity").NiveauDeConformiteQualificationConformite | null>;
    update(id: string, dto: any): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
