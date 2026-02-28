import { Repository } from 'typeorm';
import { Conformite } from './conformite.entity';
import { CreateConformiteDto } from './create-conformite.dto';
export declare class ConformiteService {
    private readonly repository;
    constructor(repository: Repository<Conformite>);
    findAll(): Promise<Conformite[]>;
    findOne(id: string): Promise<Conformite | null>;
    create(createDto: CreateConformiteDto): Promise<Conformite[]>;
    update(id: string, updateDto: any): Promise<Conformite | null>;
    remove(id: string): Promise<void>;
}
