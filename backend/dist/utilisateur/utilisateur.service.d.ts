import { Repository } from 'typeorm';
import { Utilisateur } from './utilisateur.entity';
import { CreateUtilisateurDto } from './create-utilisateur.dto';
export declare class UtilisateurService {
    private readonly repository;
    constructor(repository: Repository<Utilisateur>);
    findAll(): Promise<Utilisateur[]>;
    findOne(id: string): Promise<Utilisateur | null>;
    findByEmailOrNpi(identifier: string): Promise<Utilisateur | null>;
    create(createDto: CreateUtilisateurDto): Promise<Utilisateur[]>;
    update(id: string, updateDto: any): Promise<Utilisateur | null>;
    remove(id: string): Promise<void>;
}
