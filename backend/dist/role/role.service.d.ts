import { Repository } from 'typeorm';
import { Role } from './role.entity';
import { CreateRoleDto } from './create-role.dto';
export declare class RoleService {
    private readonly repository;
    constructor(repository: Repository<Role>);
    findAll(): Promise<Role[]>;
    findOne(id: string): Promise<Role | null>;
    create(createDto: CreateRoleDto): Promise<Role[]>;
    update(id: string, updateDto: any): Promise<Role | null>;
    remove(id: string): Promise<void>;
}
