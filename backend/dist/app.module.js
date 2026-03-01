"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const actif_informationnel_module_1 = require("./actif-informationnel/actif-informationnel.module");
const utilisateur_module_1 = require("./utilisateur/utilisateur.module");
const role_module_1 = require("./role/role.module");
const permission_module_1 = require("./permission/permission.module");
const affectation_actif_module_1 = require("./affectation-actif/affectation-actif.module");
const statut_module_1 = require("./statut/statut.module");
const campagne_evaluation_module_1 = require("./campagne-evaluation/campagne-evaluation.module");
const criticite_module_1 = require("./criticite/criticite.module");
const qualification_criticite_module_1 = require("./qualification-criticite/qualification-criticite.module");
const niveau_de_criticite_module_1 = require("./niveau-de-criticite/niveau-de-criticite.module");
const niveau_de_criticite_qualification_criticite_module_1 = require("./niveau-de-criticite-qualification-criticite/niveau-de-criticite-qualification-criticite.module");
const evaluation_criticite_module_1 = require("./evaluation-criticite/evaluation-criticite.module");
const note_criticite_module_1 = require("./note-criticite/note-criticite.module");
const conformite_module_1 = require("./conformite/conformite.module");
const qualification_conformite_module_1 = require("./qualification-conformite/qualification-conformite.module");
const evaluation_conformite_module_1 = require("./evaluation-conformite/evaluation-conformite.module");
const note_conformite_module_1 = require("./note-conformite/note-conformite.module");
const mesure_de_conformite_module_1 = require("./mesure-de-conformite/mesure-de-conformite.module");
const etape_mesure_de_conformite_module_1 = require("./etape-mesure-de-conformite/etape-mesure-de-conformite.module");
const mise_en_conformite_module_1 = require("./mise-en-conformite/mise-en-conformite.module");
const etape_mise_en_conformite_module_1 = require("./etape-mise-en-conformite/etape-mise-en-conformite.module");
const organisation_module_1 = require("./organisation/organisation.module");
const niveau_conformite_module_1 = require("./niveau-conformite/niveau-conformite.module");
const niveau_de_conformite_qualification_conformite_module_1 = require("./niveau-de-conformite-qualification-conformite/niveau-de-conformite-qualification-conformite.module");
const mongoose_1 = require("@nestjs/mongoose");
const audit_log_module_1 = require("./audit-log/audit-log.module");
const verification_identite_module_1 = require("./verification-identite/verification-identite.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                url: process.env.DATABASE_URL || 'postgresql://grc_user:grc_password@localhost:5432/grc_db',
                autoLoadEntities: true,
                synchronize: true,
            }),
            mongoose_1.MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://grc_user:grc_password@localhost:27017/grc_audit?authSource=admin'),
            audit_log_module_1.AuditLogModule,
            actif_informationnel_module_1.ActifInformationnelModule,
            utilisateur_module_1.UtilisateurModule,
            role_module_1.RoleModule,
            permission_module_1.PermissionModule,
            affectation_actif_module_1.AffectationActifModule,
            statut_module_1.StatutModule,
            campagne_evaluation_module_1.CampagneEvaluationModule,
            criticite_module_1.CriticiteModule,
            qualification_criticite_module_1.QualificationCriticiteModule,
            niveau_de_criticite_module_1.NiveauDeCriticiteModule,
            niveau_de_criticite_qualification_criticite_module_1.NiveauDeCriticiteQualificationCriticiteModule,
            evaluation_criticite_module_1.EvaluationCriticiteModule,
            note_criticite_module_1.NoteCriticiteModule,
            conformite_module_1.ConformiteModule,
            qualification_conformite_module_1.QualificationConformiteModule,
            evaluation_conformite_module_1.EvaluationConformiteModule,
            note_conformite_module_1.NoteConformiteModule,
            mesure_de_conformite_module_1.MesureDeConformiteModule,
            etape_mesure_de_conformite_module_1.EtapeMesureDeConformiteModule,
            mise_en_conformite_module_1.MiseEnConformiteModule,
            etape_mise_en_conformite_module_1.EtapeMiseEnConformiteModule,
            organisation_module_1.OrganisationModule,
            verification_identite_module_1.VerificationIdentiteModule,
            niveau_conformite_module_1.NiveauConformiteModule,
            niveau_de_conformite_qualification_conformite_module_1.NiveauDeConformiteQualificationConformiteModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map