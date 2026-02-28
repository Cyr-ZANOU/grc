import { Repository } from 'typeorm';
import { QualificationConformite } from './qualification-conformite.entity';
import { CreateQualificationConformiteDto } from './create-qualification-conformite.dto';
export declare class QualificationConformiteService {
    private readonly repository;
    constructor(repository: Repository<QualificationConformite>);
    findAll(): Promise<QualificationConformite[]>;
    findOne(id: string): Promise<QualificationConformite | null>;
    create(createDto: CreateQualificationConformiteDto): Promise<QualificationConformite[]>;
    update(id: string, updateDto: any): Promise<QualificationConformite | null>;
    remove(id: string): Promise<void>;
}
