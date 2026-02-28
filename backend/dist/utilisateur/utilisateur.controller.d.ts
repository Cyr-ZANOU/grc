import { UtilisateurService } from './utilisateur.service';
import { Utilisateur } from './utilisateur.entity';
import { CreateUtilisateurDto } from './create-utilisateur.dto';
export declare class UtilisateurController {
    private readonly service;
    constructor(service: UtilisateurService);
    create(createDto: CreateUtilisateurDto): Promise<Utilisateur[]>;
    findAll(): Promise<Utilisateur[]>;
    findOne(id: string): Promise<Utilisateur | null>;
    update(id: string, updateDto: any): Promise<Utilisateur | null>;
    remove(id: string): Promise<void>;
}
