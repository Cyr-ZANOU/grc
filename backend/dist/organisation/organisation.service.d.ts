import { Repository } from 'typeorm';
import { Organisation } from './organisation.entity';
import { CreateOrganisationDto } from './create-organisation.dto';
export declare class OrganisationService {
    private readonly repository;
    constructor(repository: Repository<Organisation>);
    findAll(): Promise<Organisation[]>;
    findOne(id: string): Promise<Organisation | null>;
    create(createDto: CreateOrganisationDto): Promise<Organisation[]>;
    update(id: string, updateDto: any): Promise<Organisation | null>;
    remove(id: string): Promise<void>;
}
