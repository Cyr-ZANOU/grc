import { Repository } from 'typeorm';
import { NoteCriticite } from './note-criticite.entity';
import { CreateNoteCriticiteDto } from './create-note-criticite.dto';
export declare class NoteCriticiteService {
    private readonly repository;
    constructor(repository: Repository<NoteCriticite>);
    findAll(): Promise<NoteCriticite[]>;
    findOne(id: string): Promise<NoteCriticite | null>;
    findByEvaluationId(evaluationId: string): Promise<NoteCriticite[]>;
    create(createDto: CreateNoteCriticiteDto): Promise<NoteCriticite[]>;
    update(id: string, updateDto: any): Promise<NoteCriticite | null>;
    remove(id: string): Promise<void>;
}
