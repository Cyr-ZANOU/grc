import { ConformiteService } from './conformite.service';
import { Conformite } from './conformite.entity';
import { CreateConformiteDto } from './create-conformite.dto';
export declare class ConformiteController {
    private readonly service;
    constructor(service: ConformiteService);
    create(createDto: CreateConformiteDto): Promise<Conformite[]>;
    findAll(): Promise<Conformite[]>;
    findOne(id: string): Promise<Conformite | null>;
    update(id: string, updateDto: any): Promise<Conformite | null>;
    remove(id: string): Promise<void>;
}
