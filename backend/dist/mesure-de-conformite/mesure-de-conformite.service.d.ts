import { Repository } from 'typeorm';
import { MesureDeConformite } from './mesure-de-conformite.entity';
import { CreateMesureDeConformiteDto } from './create-mesure-de-conformite.dto';
export declare class MesureDeConformiteService {
    private readonly repository;
    constructor(repository: Repository<MesureDeConformite>);
    findAll(): Promise<MesureDeConformite[]>;
    findOne(id: string): Promise<MesureDeConformite | null>;
    create(createDto: CreateMesureDeConformiteDto): Promise<MesureDeConformite[]>;
    update(id: string, updateDto: any): Promise<MesureDeConformite | null>;
    remove(id: string): Promise<void>;
}
