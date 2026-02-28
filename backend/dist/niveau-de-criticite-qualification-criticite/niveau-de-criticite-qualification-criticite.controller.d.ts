import { NiveauDeCriticiteQualificationCriticiteService } from './niveau-de-criticite-qualification-criticite.service';
import { NiveauDeCriticiteQualificationCriticite } from './niveau-de-criticite-qualification-criticite.entity';
import { CreateNiveauDeCriticiteQualificationCriticiteDto } from './create-niveau-de-criticite-qualification-criticite.dto';
export declare class NiveauDeCriticiteQualificationCriticiteController {
    private readonly service;
    constructor(service: NiveauDeCriticiteQualificationCriticiteService);
    create(createDto: CreateNiveauDeCriticiteQualificationCriticiteDto): Promise<NiveauDeCriticiteQualificationCriticite[]>;
    findAll(): Promise<NiveauDeCriticiteQualificationCriticite[]>;
    findOne(id: string): Promise<NiveauDeCriticiteQualificationCriticite | null>;
    update(id: string, updateDto: any): Promise<NiveauDeCriticiteQualificationCriticite | null>;
    remove(id: string): Promise<void>;
}
