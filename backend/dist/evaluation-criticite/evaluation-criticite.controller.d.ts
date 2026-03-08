import { EvaluationCriticiteService } from './evaluation-criticite.service';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { CreateEvaluationCriticiteDto } from './create-evaluation-criticite.dto';
export declare class EvaluationCriticiteController {
    private readonly service;
    constructor(service: EvaluationCriticiteService);
    create(createDto: CreateEvaluationCriticiteDto): Promise<EvaluationCriticite[]>;
    saveNote(dto: {
        actifId: string;
        campagneId: string;
        qualificationId: string;
        niveauQualificationId: string;
        valeur: number;
    }): Promise<EvaluationCriticite>;
    findAll(): Promise<EvaluationCriticite[]>;
    findByActif(actifId: string): Promise<{
        progression: number;
        noteCount: number;
        totalQualifications: number;
        id: string;
        ordre: number;
        dateEvaluation: Date;
        actifId: string;
        actif: any;
        campagneId: string;
        campagne: any;
        statut: import("../common/enums/statut-evaluation.enum").StatutEvaluation;
    }[]>;
    findOne(id: string): Promise<EvaluationCriticite | null>;
    update(id: string, updateDto: any): Promise<EvaluationCriticite | null>;
    remove(id: string): Promise<void>;
}
