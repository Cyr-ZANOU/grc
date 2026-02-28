import { NiveauDeCriticiteService } from './niveau-de-criticite.service';
import { NiveauDeCriticite } from './niveau-de-criticite.entity';
import { CreateNiveauDeCriticiteDto } from './create-niveau-de-criticite.dto';
export declare class NiveauDeCriticiteController {
    private readonly service;
    constructor(service: NiveauDeCriticiteService);
    create(createDto: CreateNiveauDeCriticiteDto): Promise<NiveauDeCriticite[]>;
    findAll(): Promise<NiveauDeCriticite[]>;
    findOne(id: string): Promise<NiveauDeCriticite | null>;
    update(id: string, updateDto: any): Promise<NiveauDeCriticite | null>;
    remove(id: string): Promise<void>;
}
