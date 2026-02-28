import { Repository } from 'typeorm';
import { QualificationCriticite } from './qualification-criticite.entity';
import { CreateQualificationCriticiteDto } from './create-qualification-criticite.dto';
export declare class QualificationCriticiteService {
    private readonly repository;
    constructor(repository: Repository<QualificationCriticite>);
    findAll(): Promise<QualificationCriticite[]>;
    findOne(id: string): Promise<QualificationCriticite | null>;
    create(createDto: CreateQualificationCriticiteDto): Promise<QualificationCriticite[]>;
    update(id: string, updateDto: any): Promise<QualificationCriticite | null>;
    remove(id: string): Promise<void>;
}
