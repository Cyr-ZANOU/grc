import { QualificationConformiteService } from './qualification-conformite.service';
import { QualificationConformite } from './qualification-conformite.entity';
import { CreateQualificationConformiteDto } from './create-qualification-conformite.dto';
export declare class QualificationConformiteController {
    private readonly service;
    constructor(service: QualificationConformiteService);
    create(createDto: CreateQualificationConformiteDto): Promise<QualificationConformite[]>;
    findAll(): Promise<QualificationConformite[]>;
    findOne(id: string): Promise<QualificationConformite | null>;
    update(id: string, updateDto: any): Promise<QualificationConformite | null>;
    remove(id: string): Promise<void>;
}
