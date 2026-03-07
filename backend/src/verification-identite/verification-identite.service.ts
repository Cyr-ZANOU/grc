import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { UtilisateurService } from '../utilisateur/utilisateur.service';

interface IdentityData {
    Nom: string;
    Prenoms: string;
    NPI: string;
    Email: string;
    MotDePasse: string;
}

@Injectable()
export class VerificationIdentiteService {
    private data: IdentityData[] = [];

    constructor(
        private readonly utilisateurService: UtilisateurService
    ) {
        this.loadData();
    }

    private loadData() {
        // Le chemin d'accès au fichier json au niveau de la racine du serveur backend (/app)
        const filePath = path.join(process.cwd(), 'npi_benin.json');
        try {
            const fileData = fs.readFileSync(filePath, 'utf8');
            this.data = JSON.parse(fileData);
        } catch (error) {
            console.error("Erreur de lecture du fichier d'identités NPI :", error);
            this.data = [];
        }
    }

    async verifyConnection(identifier: string, motDePasse: string): Promise<any> {
        const user = this.data.find(
            (u) => (u.NPI === identifier || u.Email === identifier) && u.MotDePasse === motDePasse
        );

        if (!user) {
            throw new UnauthorizedException("Identifiant ou mot de passe incorrect.");
        }

        // Vérification supplémentaire : l'utilisateur doit être présent dans le système
        const systemUser = await this.utilisateurService.findByEmailOrNpi(identifier);

        if (!systemUser) {
            throw new UnauthorizedException("Bien que vos informations NPI soient correctes, vous n'êtes pas encore enregistré dans le système GRC. Veuillez contacter un administrateur.");
        }

        // On ne renvoie pas le mot de passe dans la réponse
        const { MotDePasse, ...safeUser } = user;
        return {
            success: true,
            message: "Vérification réussie.",
            data: {
                ...safeUser,
                systemId: systemUser.id
            }
        };
    }

    lookupIdentity(identifier: string): any {
        const user = this.data.find(
            (u) => u.NPI === identifier || u.Email === identifier
        );

        if (!user) {
            throw new NotFoundException(`Aucune identité trouvée pour l'identifiant: ${identifier}`);
        }

        return {
            Nom: user.Nom,
            Prenoms: user.Prenoms
        };
    }
}
