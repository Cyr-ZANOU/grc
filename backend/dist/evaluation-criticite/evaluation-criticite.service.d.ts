import { Repository } from 'typeorm';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { CreateEvaluationCriticiteDto } from './create-evaluation-criticite.dto';
import { NoteCriticite } from '../note-criticite/note-criticite.entity';
import { QualificationCriticite } from '../qualification-criticite/qualification-criticite.entity';
import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';
export declare class EvaluationCriticiteService {
    private readonly repository;
    private readonly noteRepository;
    private readonly qualificationRepository;
    constructor(repository: Repository<EvaluationCriticite>, noteRepository: Repository<NoteCriticite>, qualificationRepository: Repository<QualificationCriticite>);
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
        statut: StatutEvaluation;
    }[]>;
    findOne(id: string): Promise<EvaluationCriticite | null>;
    create(createDto: CreateEvaluationCriticiteDto): Promise<EvaluationCriticite[]>;
    update(id: string, updateDto: any): Promise<EvaluationCriticite | null>;
    remove(id: string): Promise<void>;
    saveNote(dto: {
        actifId: string;
        campagneId: string;
        qualificationId: string;
        niveauQualificationId: string;
        valeur: number;
    }): Promise<EvaluationCriticite>;
}
