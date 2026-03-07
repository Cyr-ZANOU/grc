import { Module } from '@nestjs/common';
import { VerificationIdentiteController } from './verification-identite.controller';
import { VerificationIdentiteService } from './verification-identite.service';
import { UtilisateurModule } from '../utilisateur/utilisateur.module';

@Module({
  imports: [UtilisateurModule],
  controllers: [VerificationIdentiteController],
  providers: [VerificationIdentiteService]
})
export class VerificationIdentiteModule { }
