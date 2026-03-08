import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';
export declare class CreateEvaluationConformiteDto {
    ordre?: number;
    dateEvaluation?: Date;
    actifId?: string;
    campagneId?: string;
    statut?: StatutEvaluation;
}
