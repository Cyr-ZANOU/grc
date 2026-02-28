import { Repository } from 'typeorm';
import { Statut } from './statut.entity';
import { CreateStatutDto } from './create-statut.dto';
export declare class StatutService {
    private readonly repository;
    constructor(repository: Repository<Statut>);
    findAll(): Promise<Statut[]>;
    findOne(id: string): Promise<Statut | null>;
    create(createDto: CreateStatutDto): Promise<Statut[]>;
    update(id: string, updateDto: any): Promise<Statut | null>;
    remove(id: string): Promise<void>;
}
