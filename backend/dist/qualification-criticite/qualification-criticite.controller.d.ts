import { QualificationCriticiteService } from './qualification-criticite.service';
import { QualificationCriticite } from './qualification-criticite.entity';
import { CreateQualificationCriticiteDto } from './create-qualification-criticite.dto';
export declare class QualificationCriticiteController {
    private readonly service;
    constructor(service: QualificationCriticiteService);
    create(createDto: CreateQualificationCriticiteDto): Promise<QualificationCriticite[]>;
    findAll(): Promise<QualificationCriticite[]>;
    findOne(id: string): Promise<QualificationCriticite | null>;
    update(id: string, updateDto: any): Promise<QualificationCriticite | null>;
    remove(id: string): Promise<void>;
}
