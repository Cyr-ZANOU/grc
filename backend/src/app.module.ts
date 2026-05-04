import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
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
import { AffectationActifModule } from './affectation-actif/affectation-actif.module';
import { AffectationActif } from './affectation-actif/affectation-actif.entity';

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
import { NiveauConformiteModule } from './niveau-conformite/niveau-conformite.module';
import { NiveauDeConformiteQualificationConformiteModule } from './niveau-de-conformite-qualification-conformite/niveau-de-conformite-qualification-conformite.module';

import { CategorieMenaceModule } from './categorie-menace/categorie-menace.module';
import { MenaceModule } from './menace/menace.module';
import { EchelleProbabiliteModule } from './echelle-probabilite/echelle-probabilite.module';
import { EchelleImpactModule } from './echelle-impact/echelle-impact.module';
import { EvaluationRisqueModule } from './evaluation-risque/evaluation-risque.module';
import { NoteRisqueModule } from './note-risque/note-risque.module';
import { PlanTraitementModule } from './plan-traitement/plan-traitement.module';
import { MenaceEchelleProbabiliteModule } from './menace-echelle-probabilite/menace-echelle-probabilite.module';
import { IncidentModule } from './incident/incident.module';
import { ActionIncidentModule } from './action-incident/action-incident.module';
import { NotificationModule } from './notification/notification.module';
import { CommentaireValidationModule } from './commentaire-validation/commentaire-validation.module';

import { DocumentModule } from './document/document.module';
import { ExportImportModule } from './export-import/export-import.module';
import { MongooseModule } from '@nestjs/mongoose';
import { AuditLogModule } from './audit-log/audit-log.module';
import { VerificationIdentiteModule } from './verification-identite/verification-identite.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL || 'postgresql://grc_user:grc_password@localhost:1003/grc_db',
      autoLoadEntities: true,
      synchronize: true, // Use only in dev
    }),
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://grc_user:grc_password@localhost:27017/grc_audit?authSource=admin'),
    AuditLogModule,
    ActifInformationnelModule,
    UtilisateurModule,
    RoleModule,
    PermissionModule,
    AffectationActifModule,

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
    VerificationIdentiteModule,
    NiveauConformiteModule,
    NiveauDeConformiteQualificationConformiteModule,

    // Risques
    CategorieMenaceModule,
    MenaceModule,
    EchelleProbabiliteModule,
    EchelleImpactModule,
    EvaluationRisqueModule,
    NoteRisqueModule,
    PlanTraitementModule,
    MenaceEchelleProbabiliteModule,

    // Incidents
    IncidentModule,
    ActionIncidentModule,

    // Notifications
    NotificationModule,

    // Documents
    DocumentModule,

    // Export / Import
    ExportImportModule,

    // Validation / Approbation
    CommentaireValidationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    const { AuditMiddleware } = require('./audit-log/audit.middleware');
    consumer.apply(AuditMiddleware).forRoutes('*');
  }
}
