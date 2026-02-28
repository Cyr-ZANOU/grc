import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ActifInformationnelModule } from './actif-informationnel/actif-informationnel.module';
import { ActifInformationnel } from './actif-informationnel/actif-informationnel.entity';
import { UtilisateurModule } from './utilisateur/utilisateur.module';
import { Utilisateur } from './utilisateur/utilisateur.entity';
import { RoleModule } from './role/role.module';
import { Role } from './role/role.entity';
import { PermissionModule } from './permission/permission.module';
import { Permission } from './permission/permission.entity';
import { StatutModule } from './statut/statut.module';
import { Statut } from './statut/statut.entity';
import { CampagneEvaluationModule } from './campagne-evaluation/campagne-evaluation.module';
import { CampagneEvaluation } from './campagne-evaluation/campagne-evaluation.entity';
import { CriticiteModule } from './criticite/criticite.module';
import { Criticite } from './criticite/criticite.entity';
import { QualificationCriticiteModule } from './qualification-criticite/qualification-criticite.module';
import { QualificationCriticite } from './qualification-criticite/qualification-criticite.entity';
import { NiveauDeCriticiteModule } from './niveau-de-criticite/niveau-de-criticite.module';
import { NiveauDeCriticite } from './niveau-de-criticite/niveau-de-criticite.entity';
import { NiveauDeCriticiteQualificationCriticiteModule } from './niveau-de-criticite-qualification-criticite/niveau-de-criticite-qualification-criticite.module';
import { NiveauDeCriticiteQualificationCriticite } from './niveau-de-criticite-qualification-criticite/niveau-de-criticite-qualification-criticite.entity';
import { EvaluationCriticiteModule } from './evaluation-criticite/evaluation-criticite.module';
import { EvaluationCriticite } from './evaluation-criticite/evaluation-criticite.entity';
import { NoteCriticiteModule } from './note-criticite/note-criticite.module';
import { NoteCriticite } from './note-criticite/note-criticite.entity';
import { ConformiteModule } from './conformite/conformite.module';
import { Conformite } from './conformite/conformite.entity';
import { QualificationConformiteModule } from './qualification-conformite/qualification-conformite.module';
import { QualificationConformite } from './qualification-conformite/qualification-conformite.entity';
import { EvaluationConformiteModule } from './evaluation-conformite/evaluation-conformite.module';
import { EvaluationConformite } from './evaluation-conformite/evaluation-conformite.entity';
import { NoteConformiteModule } from './note-conformite/note-conformite.module';
import { NoteConformite } from './note-conformite/note-conformite.entity';
import { MesureDeConformiteModule } from './mesure-de-conformite/mesure-de-conformite.module';
import { MesureDeConformite } from './mesure-de-conformite/mesure-de-conformite.entity';
import { EtapeMesureDeConformiteModule } from './etape-mesure-de-conformite/etape-mesure-de-conformite.module';
import { EtapeMesureDeConformite } from './etape-mesure-de-conformite/etape-mesure-de-conformite.entity';
import { MiseEnConformiteModule } from './mise-en-conformite/mise-en-conformite.module';
import { MiseEnConformite } from './mise-en-conformite/mise-en-conformite.entity';
import { EtapeMiseEnConformiteModule } from './etape-mise-en-conformite/etape-mise-en-conformite.module';
import { EtapeMiseEnConformite } from './etape-mise-en-conformite/etape-mise-en-conformite.entity';
import { OrganisationModule } from './organisation/organisation.module';
import { Organisation } from './organisation/organisation.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL || 'postgresql://grc_user:grc_password@localhost:5432/grc_db',
      autoLoadEntities: true,
      synchronize: true, // Use only in dev
    }),
    ActifInformationnelModule,
    UtilisateurModule,
    RoleModule,
    PermissionModule,
    StatutModule,
    CampagneEvaluationModule,
    CriticiteModule,
    QualificationCriticiteModule,
    NiveauDeCriticiteModule,
    NiveauDeCriticiteQualificationCriticiteModule,
    EvaluationCriticiteModule,
    NoteCriticiteModule,
    ConformiteModule,
    QualificationConformiteModule,
    EvaluationConformiteModule,
    NoteConformiteModule,
    MesureDeConformiteModule,
    EtapeMesureDeConformiteModule,
    MiseEnConformiteModule,
    EtapeMiseEnConformiteModule,
    OrganisationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
