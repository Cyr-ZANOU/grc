import { EvaluationCriticiteService } from './evaluation-criticite.service';
import { EvaluationCriticite } from './evaluation-criticite.entity';
import { CreateEvaluationCriticiteDto } from './create-evaluation-criticite.dto';
export declare class EvaluationCriticiteController {
    private readonly service;
    constructor(service: EvaluationCriticiteService);
    create(createDto: CreateEvaluationCriticiteDto): Promise<EvaluationCriticite[]>;
    findAll(): Promise<EvaluationCriticite[]>;
    findOne(id: string): Promise<EvaluationCriticite | null>;
    update(id: string, updateDto: any): Promise<EvaluationCriticite | null>;
    remove(id: string): Promise<void>;
}
