import { StatutService } from './statut.service';
import { Statut } from './statut.entity';
import { CreateStatutDto } from './create-statut.dto';
export declare class StatutController {
    private readonly service;
    constructor(service: StatutService);
    create(createDto: CreateStatutDto): Promise<Statut[]>;
    findAll(): Promise<Statut[]>;
    findOne(id: string): Promise<Statut | null>;
    update(id: string, updateDto: any): Promise<Statut | null>;
    remove(id: string): Promise<void>;
}
