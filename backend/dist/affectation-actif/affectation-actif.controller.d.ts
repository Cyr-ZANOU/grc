import { AffectationActifService } from './affectation-actif.service';
import { AffectationActif } from './affectation-actif.entity';
import { CreateAffectationActifDto } from './create-affectation-actif.dto';
export declare class AffectationActifController {
    private readonly service;
    constructor(service: AffectationActifService);
    create(createDto: CreateAffectationActifDto): Promise<AffectationActif[]>;
    findAll(): Promise<AffectationActif[]>;
    findOne(id: string): Promise<AffectationActif | null>;
    update(id: string, updateDto: any): Promise<AffectationActif | null>;
    remove(id: string): Promise<void>;
}
