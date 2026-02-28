import { Repository } from 'typeorm';
import { MiseEnConformite } from './mise-en-conformite.entity';
import { CreateMiseEnConformiteDto } from './create-mise-en-conformite.dto';
export declare class MiseEnConformiteService {
    private readonly repository;
    constructor(repository: Repository<MiseEnConformite>);
    findAll(): Promise<MiseEnConformite[]>;
    findOne(id: string): Promise<MiseEnConformite | null>;
    create(createDto: CreateMiseEnConformiteDto): Promise<MiseEnConformite[]>;
    update(id: string, updateDto: any): Promise<MiseEnConformite | null>;
    remove(id: string): Promise<void>;
}
