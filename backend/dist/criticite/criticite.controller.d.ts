import { CriticiteService } from './criticite.service';
import { Criticite } from './criticite.entity';
import { CreateCriticiteDto } from './create-criticite.dto';
export declare class CriticiteController {
    private readonly service;
    constructor(service: CriticiteService);
    create(createDto: CreateCriticiteDto): Promise<Criticite[]>;
    findAll(): Promise<Criticite[]>;
    findOne(id: string): Promise<Criticite | null>;
    update(id: string, updateDto: any): Promise<Criticite | null>;
    remove(id: string): Promise<void>;
}
