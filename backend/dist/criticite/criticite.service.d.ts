import { Repository } from 'typeorm';
import { Criticite } from './criticite.entity';
import { CreateCriticiteDto } from './create-criticite.dto';
export declare class CriticiteService {
    private readonly repository;
    constructor(repository: Repository<Criticite>);
    findAll(): Promise<Criticite[]>;
    findOne(id: string): Promise<Criticite | null>;
    create(createDto: CreateCriticiteDto): Promise<Criticite[]>;
    update(id: string, updateDto: any): Promise<Criticite | null>;
    remove(id: string): Promise<void>;
}
