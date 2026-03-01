import { VerificationIdentiteService } from './verification-identite.service';
export declare class VerificationIdentiteController {
    private readonly verificationIdentiteService;
    constructor(verificationIdentiteService: VerificationIdentiteService);
    verifyConnection(body: {
        identifiant: string;
        motDePasse: string;
    }): any;
    lookupIdentity(identifiant: string): any;
}
