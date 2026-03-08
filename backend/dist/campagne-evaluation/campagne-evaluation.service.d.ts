import { Repository } from 'typeorm';
import { CampagneEvaluation } from './campagne-evaluation.entity';
export declare class CampagneEvaluationService {
    private readonly campagneRepository;
    constructor(campagneRepository: Repository<CampagneEvaluation>);
    verifierValiditeCampagne(statut: string, dateFinStr?: Date | string, idExclude?: string): Promise<void>;
    create(createDto: Partial<CampagneEvaluation>): Promise<CampagneEvaluation>;
    findAll(): Promise<CampagneEvaluation[]>;
    findOne(id: string): Promise<CampagneEvaluation | null>;
    update(id: string, updateDto: Partial<CampagneEvaluation>): Promise<CampagneEvaluation & Partial<CampagneEvaluation>>;
    remove(id: string): Promise<CampagneEvaluation>;
}
