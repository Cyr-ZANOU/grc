import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UtilisateurService } from './utilisateur.service';
import { UtilisateurController } from './utilisateur.controller';
import { Utilisateur } from './utilisateur.entity';
import { AffectationActif } from '../affectation-actif/affectation-actif.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Utilisateur, AffectationActif])],
  controllers: [UtilisateurController],
  providers: [UtilisateurService],
  exports: [UtilisateurService]
})
export class UtilisateurModule { }
