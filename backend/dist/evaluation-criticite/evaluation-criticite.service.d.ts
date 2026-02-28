import { Repository } from 'typeorm';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { CreateEvaluationCriticiteDto } from './create-evaluation-criticite.dto';
export declare class EvaluationCriticiteService {
    private readonly repository;
    constructor(repository: Repository<EvaluationCriticite>);
    findAll(): Promise<EvaluationCriticite[]>;
    findOne(id: string): Promise<EvaluationCriticite | null>;
    create(createDto: CreateEvaluationCriticiteDto): Promise<EvaluationCriticite[]>;
    update(id: string, updateDto: any): Promise<EvaluationCriticite | null>;
    remove(id: string): Promise<void>;
}
