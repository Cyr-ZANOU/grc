import { Repository } from 'typeorm';
import { NiveauDeCriticite } from './niveau-de-criticite.entity';
import { CreateNiveauDeCriticiteDto } from './create-niveau-de-criticite.dto';
export declare class NiveauDeCriticiteService {
    private readonly repository;
    constructor(repository: Repository<NiveauDeCriticite>);
    findAll(): Promise<NiveauDeCriticite[]>;
    findOne(id: string): Promise<NiveauDeCriticite | null>;
    create(createDto: CreateNiveauDeCriticiteDto): Promise<NiveauDeCriticite[]>;
    update(id: string, updateDto: any): Promise<NiveauDeCriticite | null>;
    remove(id: string): Promise<void>;
}
