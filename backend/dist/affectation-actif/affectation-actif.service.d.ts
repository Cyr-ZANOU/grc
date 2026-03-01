import { Repository } from 'typeorm';
import { AffectationActif } from './affectation-actif.entity';
import { CreateAffectationActifDto } from './create-affectation-actif.dto';
export declare class AffectationActifService {
    private readonly repository;
    constructor(repository: Repository<AffectationActif>);
    findAll(): Promise<AffectationActif[]>;
    findOne(id: string): Promise<AffectationActif | null>;
    create(createDto: CreateAffectationActifDto): Promise<AffectationActif[]>;
    update(id: string, updateDto: any): Promise<AffectationActif | null>;
    remove(id: string): Promise<void>;
}
