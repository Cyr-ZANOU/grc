import { Repository } from 'typeorm';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { CreateEvaluationConformiteDto } from './create-evaluation-conformite.dto';
import { NoteConformite } from '../note-conformite/note-conformite.entity';
import { QualificationConformite } from '../qualification-conformite/qualification-conformite.entity';
import { StatutEvaluation } from '../common/enums/statut-evaluation.enum';
export declare class EvaluationConformiteService {
    private readonly repository;
    private readonly noteRepository;
    private readonly qualificationRepository;
    constructor(repository: Repository<EvaluationConformite>, noteRepository: Repository<NoteConformite>, qualificationRepository: Repository<QualificationConformite>);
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
        statut: StatutEvaluation;
    }[]>;
    findOne(id: string): Promise<EvaluationConformite | null>;
    create(createDto: CreateEvaluationConformiteDto): Promise<EvaluationConformite[]>;
    update(id: string, updateDto: any): Promise<EvaluationConformite | null>;
    remove(id: string): Promise<void>;
    saveNote(dto: {
        actifId: string;
        campagneId: string;
        qualificationId: string;
        niveauQualificationId: string;
        valeur: number;
    }): Promise<EvaluationConformite>;
}
