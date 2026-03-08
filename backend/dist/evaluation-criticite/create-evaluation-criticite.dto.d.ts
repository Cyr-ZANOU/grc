import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';
export declare class CreateEvaluationCriticiteDto {
    ordre?: number;
    dateEvaluation?: Date;
    actifId?: string;
    campagneId?: string;
    statut?: StatutEvaluation;
}
