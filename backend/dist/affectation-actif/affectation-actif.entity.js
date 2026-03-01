"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AffectationActif = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let AffectationActif = class AffectationActif {
    id;
    dateDebut;
    dateFin;
    utilisateur;
    role;
    actif;
};
exports.AffectationActif = AffectationActif;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AffectationActif.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], AffectationActif.prototype, "dateDebut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], AffectationActif.prototype, "dateFin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../utilisateur/utilisateur.entity').Utilisateur }),
    (0, typeorm_1.ManyToOne)('Utilisateur', { eager: true, nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'utilisateurId' }),
    __metadata("design:type", Object)
], AffectationActif.prototype, "utilisateur", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../role/role.entity').Role }),
    (0, typeorm_1.ManyToOne)('Role', { eager: true, nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'roleId' }),
    __metadata("design:type", Object)
], AffectationActif.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../actif-informationnel/actif-informationnel.entity').ActifInformationnel }),
    (0, typeorm_1.ManyToOne)('ActifInformationnel', { eager: true, nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'actifId' }),
    __metadata("design:type", Object)
], AffectationActif.prototype, "actif", void 0);
exports.AffectationActif = AffectationActif = __decorate([
    (0, typeorm_1.Entity)()
], AffectationActif);
//# sourceMappingURL=affectation-actif.entity.js.map