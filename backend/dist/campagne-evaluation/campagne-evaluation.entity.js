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
exports.CampagneEvaluation = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const statut_entity_1 = require("../statut/statut.entity");
let CampagneEvaluation = class CampagneEvaluation {
    id;
    nom;
    dateDebut;
    dateFin;
    statut;
};
exports.CampagneEvaluation = CampagneEvaluation;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], CampagneEvaluation.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], CampagneEvaluation.prototype, "nom", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], CampagneEvaluation.prototype, "dateDebut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], CampagneEvaluation.prototype, "dateFin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => statut_entity_1.Statut }),
    (0, typeorm_1.ManyToOne)(() => statut_entity_1.Statut, { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'statutId' }),
    __metadata("design:type", statut_entity_1.Statut)
], CampagneEvaluation.prototype, "statut", void 0);
exports.CampagneEvaluation = CampagneEvaluation = __decorate([
    (0, typeorm_1.Entity)()
], CampagneEvaluation);
//# sourceMappingURL=campagne-evaluation.entity.js.map