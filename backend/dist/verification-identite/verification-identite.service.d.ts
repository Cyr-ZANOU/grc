import { UtilisateurService } from '../utilisateur/utilisateur.service';
export declare class VerificationIdentiteService {
    private readonly utilisateurService;
    private data;
    constructor(utilisateurService: UtilisateurService);
    private loadData;
    verifyConnection(identifier: string, motDePasse: string): Promise<any>;
    lookupIdentity(identifier: string): any;
}
