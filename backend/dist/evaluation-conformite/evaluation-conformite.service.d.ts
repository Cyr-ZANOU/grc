import { Repository } from 'typeorm';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { CreateEvaluationConformiteDto } from './create-evaluation-conformite.dto';
export declare class EvaluationConformiteService {
    private readonly repository;
    constructor(repository: Repository<EvaluationConformite>);
    findAll(): Promise<EvaluationConformite[]>;
    findOne(id: string): Promise<EvaluationConformite | null>;
    create(createDto: CreateEvaluationConformiteDto): Promise<EvaluationConformite[]>;
    update(id: string, updateDto: any): Promise<EvaluationConformite | null>;
    remove(id: string): Promise<void>;
}
