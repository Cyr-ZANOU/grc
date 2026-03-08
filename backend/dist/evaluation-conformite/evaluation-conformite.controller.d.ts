import { EvaluationConformiteService } from './evaluation-conformite.service';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { CreateEvaluationConformiteDto } from './create-evaluation-conformite.dto';
export declare class EvaluationConformiteController {
    private readonly service;
    constructor(service: EvaluationConformiteService);
    create(createDto: CreateEvaluationConformiteDto): Promise<EvaluationConformite[]>;
    saveNote(dto: {
        actifId: string;
        campagneId: string;
        qualificationId: string;
        niveauQualificationId: string;
        valeur: number;
    }): Promise<EvaluationConformite>;
    findAll(): Promise<EvaluationConformite[]>;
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
    findOne(id: string): Promise<EvaluationConformite | null>;
    update(id: string, updateDto: any): Promise<EvaluationConformite | null>;
    remove(id: string): Promise<void>;
}
