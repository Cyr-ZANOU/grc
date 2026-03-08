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
exports.NoteCriticite = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let NoteCriticite = class NoteCriticite {
    id;
    valeur;
    dateNote;
    evaluationId;
    evaluation;
    niveauQualification;
};
exports.NoteCriticite = NoteCriticite;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], NoteCriticite.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'float', nullable: true }),
    __metadata("design:type", Number)
], NoteCriticite.prototype, "valeur", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], NoteCriticite.prototype, "dateNote", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], NoteCriticite.prototype, "evaluationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)('EvaluationCriticite', { nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'evaluationId' }),
    __metadata("design:type", Object)
], NoteCriticite.prototype, "evaluation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../niveau-de-criticite-qualification-criticite/niveau-de-criticite-qualification-criticite.entity').NiveauDeCriticiteQualificationCriticite }),
    (0, typeorm_1.ManyToOne)('NiveauDeCriticiteQualificationCriticite', { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'niveauDeCriticiteQualificationCriticiteId' }),
    __metadata("design:type", Object)
], NoteCriticite.prototype, "niveauQualification", void 0);
exports.NoteCriticite = NoteCriticite = __decorate([
    (0, typeorm_1.Entity)()
], NoteCriticite);
//# sourceMappingURL=note-criticite.entity.js.map