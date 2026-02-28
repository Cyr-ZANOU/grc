import { OrganisationService } from './organisation.service';
import { Organisation } from './organisation.entity';
import { CreateOrganisationDto } from './create-organisation.dto';
export declare class OrganisationController {
    private readonly service;
    constructor(service: OrganisationService);
    create(createDto: CreateOrganisationDto): Promise<Organisation[]>;
    findAll(): Promise<Organisation[]>;
    findOne(id: string): Promise<Organisation | null>;
    update(id: string, updateDto: any): Promise<Organisation | null>;
    remove(id: string): Promise<void>;
}
