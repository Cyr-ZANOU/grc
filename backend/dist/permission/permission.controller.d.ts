import { PermissionService } from './permission.service';
import { Permission } from './permission.entity';
import { CreatePermissionDto } from './create-permission.dto';
export declare class PermissionController {
    private readonly service;
    constructor(service: PermissionService);
    create(createDto: CreatePermissionDto): Promise<Permission[]>;
    findAll(): Promise<Permission[]>;
    findOne(id: string): Promise<Permission | null>;
    update(id: string, updateDto: any): Promise<Permission | null>;
    remove(id: string): Promise<void>;
}
