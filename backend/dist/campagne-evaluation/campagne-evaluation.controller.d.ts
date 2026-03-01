import { CampagneEvaluationService } from './campagne-evaluation.service';
import { CampagneEvaluation } from './campagne-evaluation.entity';
export declare class CampagneEvaluationController {
    private readonly campagneEvaluationService;
    constructor(campagneEvaluationService: CampagneEvaluationService);
    create(createCampagneEvaluationDto: Partial<CampagneEvaluation>): Promise<CampagneEvaluation>;
    findAll(): Promise<CampagneEvaluation[]>;
    findOne(id: string): Promise<CampagneEvaluation | null>;
    update(id: string, updateCampagneEvaluationDto: Partial<CampagneEvaluation>): Promise<CampagneEvaluation & Partial<CampagneEvaluation>>;
    remove(id: string): Promise<CampagneEvaluation>;
}
