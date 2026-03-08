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
exports.EvaluationCriticite = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const statut_evaluation_enum_1 = require("../common/enums/statut-evaluation.enum");
let EvaluationCriticite = class EvaluationCriticite {
    id;
    ordre;
    dateEvaluation;
    actifId;
    actif;
    campagneId;
    campagne;
    statut;
};
exports.EvaluationCriticite = EvaluationCriticite;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EvaluationCriticite.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'float', nullable: true }),
    __metadata("design:type", Number)
], EvaluationCriticite.prototype, "ordre", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], EvaluationCriticite.prototype, "dateEvaluation", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], EvaluationCriticite.prototype, "actifId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)('ActifInformationnel', { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'actifId' }),
    __metadata("design:type", Object)
], EvaluationCriticite.prototype, "actif", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], EvaluationCriticite.prototype, "campagneId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)('CampagneEvaluation', { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'campagneId' }),
    __metadata("design:type", Object)
], EvaluationCriticite.prototype, "campagne", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: statut_evaluation_enum_1.StatutEvaluation }),
    (0, typeorm_1.Column)({ type: 'enum', enum: statut_evaluation_enum_1.StatutEvaluation, default: statut_evaluation_enum_1.StatutEvaluation.EN_COURS }),
    __metadata("design:type", String)
], EvaluationCriticite.prototype, "statut", void 0);
exports.EvaluationCriticite = EvaluationCriticite = __decorate([
    (0, typeorm_1.Entity)()
], EvaluationCriticite);
//# sourceMappingURL=evaluation-criticite.entity.js.map