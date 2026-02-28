import { Repository } from 'typeorm';
import { NiveauDeCriticiteQualificationCriticite } from './niveau-de-criticite-qualification-criticite.entity';
import { CreateNiveauDeCriticiteQualificationCriticiteDto } from './create-niveau-de-criticite-qualification-criticite.dto';
export declare class NiveauDeCriticiteQualificationCriticiteService {
    private readonly repository;
    constructor(repository: Repository<NiveauDeCriticiteQualificationCriticite>);
    findAll(): Promise<NiveauDeCriticiteQualificationCriticite[]>;
    findOne(id: string): Promise<NiveauDeCriticiteQualificationCriticite | null>;
    create(createDto: CreateNiveauDeCriticiteQualificationCriticiteDto): Promise<NiveauDeCriticiteQualificationCriticite[]>;
    update(id: string, updateDto: any): Promise<NiveauDeCriticiteQualificationCriticite | null>;
    remove(id: string): Promise<void>;
}
