import { Repository } from 'typeorm';
import { CampagneEvaluation } from './campagne-evaluation.entity';
import { CreateCampagneEvaluationDto } from './create-campagne-evaluation.dto';
export declare class CampagneEvaluationService {
    private readonly repository;
    constructor(repository: Repository<CampagneEvaluation>);
    findAll(): Promise<CampagneEvaluation[]>;
    findOne(id: string): Promise<CampagneEvaluation | null>;
    create(createDto: CreateCampagneEvaluationDto): Promise<CampagneEvaluation[]>;
    update(id: string, updateDto: any): Promise<CampagneEvaluation | null>;
    remove(id: string): Promise<void>;
}
