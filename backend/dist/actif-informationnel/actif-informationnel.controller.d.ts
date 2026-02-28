import { ActifInformationnelService } from './actif-informationnel.service';
import { ActifInformationnel } from './actif-informationnel.entity';
import { CreateActifInformationnelDto } from './create-actif-informationnel.dto';
export declare class ActifInformationnelController {
    private readonly service;
    constructor(service: ActifInformationnelService);
    create(createDto: CreateActifInformationnelDto): Promise<ActifInformationnel[]>;
    findAll(): Promise<ActifInformationnel[]>;
    findOne(id: string): Promise<ActifInformationnel | null>;
    update(id: string, updateDto: any): Promise<ActifInformationnel | null>;
    remove(id: string): Promise<void>;
}
