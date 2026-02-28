import { Repository } from 'typeorm';
import { Permission } from './permission.entity';
import { CreatePermissionDto } from './create-permission.dto';
export declare class PermissionService {
    private readonly repository;
    constructor(repository: Repository<Permission>);
    findAll(): Promise<Permission[]>;
    findOne(id: string): Promise<Permission | null>;
    create(createDto: CreatePermissionDto): Promise<Permission[]>;
    update(id: string, updateDto: any): Promise<Permission | null>;
    remove(id: string): Promise<void>;
}
