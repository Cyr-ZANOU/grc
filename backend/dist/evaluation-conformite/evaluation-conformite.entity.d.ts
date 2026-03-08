import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';
export declare class EvaluationConformite {
    id: string;
    ordre: number;
    dateEvaluation: Date;
    actifId: string;
    actif: any;
    campagneId: string;
    campagne: any;
    statut: StatutEvaluation;
}
