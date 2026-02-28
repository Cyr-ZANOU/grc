import { RoleService } from './role.service';
import { Role } from './role.entity';
import { CreateRoleDto } from './create-role.dto';
export declare class RoleController {
    private readonly service;
    constructor(service: RoleService);
    create(createDto: CreateRoleDto): Promise<Role[]>;
    findAll(): Promise<Role[]>;
    findOne(id: string): Promise<Role | null>;
    update(id: string, updateDto: any): Promise<Role | null>;
    remove(id: string): Promise<void>;
}
