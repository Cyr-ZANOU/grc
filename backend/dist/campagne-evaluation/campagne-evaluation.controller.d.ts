import { CampagneEvaluationService } from './campagne-evaluation.service';
import { CampagneEvaluation } from './campagne-evaluation.entity';
import { CreateCampagneEvaluationDto } from './create-campagne-evaluation.dto';
export declare class CampagneEvaluationController {
    private readonly service;
    constructor(service: CampagneEvaluationService);
    create(createDto: CreateCampagneEvaluationDto): Promise<CampagneEvaluation[]>;
    findAll(): Promise<CampagneEvaluation[]>;
    findOne(id: string): Promise<CampagneEvaluation | null>;
    update(id: string, updateDto: any): Promise<CampagneEvaluation | null>;
    remove(id: string): Promise<void>;
}
