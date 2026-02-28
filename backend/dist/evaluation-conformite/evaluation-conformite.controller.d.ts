import { EvaluationConformiteService } from './evaluation-conformite.service';
import { EvaluationConformite } from './evaluation-conformite.entity';
import { CreateEvaluationConformiteDto } from './create-evaluation-conformite.dto';
export declare class EvaluationConformiteController {
    private readonly service;
    constructor(service: EvaluationConformiteService);
    create(createDto: CreateEvaluationConformiteDto): Promise<EvaluationConformite[]>;
    findAll(): Promise<EvaluationConformite[]>;
    findOne(id: string): Promise<EvaluationConformite | null>;
    update(id: string, updateDto: any): Promise<EvaluationConformite | null>;
    remove(id: string): Promise<void>;
}
