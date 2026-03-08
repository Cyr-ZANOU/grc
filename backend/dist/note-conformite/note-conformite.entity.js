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
exports.NoteConformite = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let NoteConformite = class NoteConformite {
    id;
    valeur;
    dateNote;
    evaluationId;
    evaluation;
    niveauQualification;
};
exports.NoteConformite = NoteConformite;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], NoteConformite.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'float', nullable: true }),
    __metadata("design:type", Number)
], NoteConformite.prototype, "valeur", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], NoteConformite.prototype, "dateNote", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], NoteConformite.prototype, "evaluationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)('EvaluationConformite', { nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'evaluationId' }),
    __metadata("design:type", Object)
], NoteConformite.prototype, "evaluation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../niveau-de-conformite-qualification-conformite/niveau-de-conformite-qualification-conformite.entity').NiveauDeConformiteQualificationConformite }),
    (0, typeorm_1.ManyToOne)('NiveauDeConformiteQualificationConformite', { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'niveauDeConformiteQualificationConformiteId' }),
    __metadata("design:type", Object)
], NoteConformite.prototype, "niveauQualification", void 0);
exports.NoteConformite = NoteConformite = __decorate([
    (0, typeorm_1.Entity)()
], NoteConformite);
//# sourceMappingURL=note-conformite.entity.js.map