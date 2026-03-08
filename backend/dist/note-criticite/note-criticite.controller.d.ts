import { NoteCriticiteService } from './note-criticite.service';
import { NoteCriticite } from './note-criticite.entity';
import { CreateNoteCriticiteDto } from './create-note-criticite.dto';
export declare class NoteCriticiteController {
    private readonly service;
    constructor(service: NoteCriticiteService);
    create(createDto: CreateNoteCriticiteDto): Promise<NoteCriticite[]>;
    findAll(): Promise<NoteCriticite[]>;
    findOne(id: string): Promise<NoteCriticite | null>;
    findByEvaluationId(evaluationId: string): Promise<NoteCriticite[]>;
    update(id: string, updateDto: any): Promise<NoteCriticite | null>;
    remove(id: string): Promise<void>;
}
