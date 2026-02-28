import { Repository } from 'typeorm';
import { ActifInformationnel } from './actif-informationnel.entity';
import { CreateActifInformationnelDto } from './create-actif-informationnel.dto';
export declare class ActifInformationnelService {
    private readonly repository;
    constructor(repository: Repository<ActifInformationnel>);
    findAll(): Promise<ActifInformationnel[]>;
    findOne(id: string): Promise<ActifInformationnel | null>;
    create(createDto: CreateActifInformationnelDto): Promise<ActifInformationnel[]>;
    update(id: string, updateDto: any): Promise<ActifInformationnel | null>;
    remove(id: string): Promise<void>;
}
