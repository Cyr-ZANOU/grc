import { Controller, Post, Get, Body, Query, HttpCode, HttpStatus, BadRequestException } from '@nestjs/common';
import { VerificationIdentiteService } from './verification-identite.service';

@Controller('verification-identite')
export class VerificationIdentiteController {
    constructor(private readonly verificationIdentiteService: VerificationIdentiteService) { }

    @Post('verify')
    @HttpCode(HttpStatus.OK)
    verifyConnection(@Body() body: { identifiant: string; motDePasse: string }) {
        if (!body.identifiant || !body.motDePasse) {
            throw new BadRequestException("Les champs 'identifiant' et 'motDePasse' sont requis.");
        }
        return this.verificationIdentiteService.verifyConnection(body.identifiant, body.motDePasse);
    }

    @Get('lookup')
    lookupIdentity(@Query('identifiant') identifiant: string) {
        if (!identifiant) {
            throw new BadRequestException("Veuillez fournir un paramètre 'identifiant' (NPI ou Email) dans l'URL.");
        }
        return this.verificationIdentiteService.lookupIdentity(identifiant);
    }
}
