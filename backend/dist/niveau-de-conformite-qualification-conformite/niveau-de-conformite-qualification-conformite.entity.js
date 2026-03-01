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
exports.NiveauDeConformiteQualificationConformite = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let NiveauDeConformiteQualificationConformite = class NiveauDeConformiteQualificationConformite {
    id;
    description;
    qualification;
    niveau;
};
exports.NiveauDeConformiteQualificationConformite = NiveauDeConformiteQualificationConformite;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], NiveauDeConformiteQualificationConformite.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], NiveauDeConformiteQualificationConformite.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../qualification-conformite/qualification-conformite.entity').QualificationConformite }),
    (0, typeorm_1.ManyToOne)('QualificationConformite', { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'qualificationConformiteId' }),
    __metadata("design:type", Object)
], NiveauDeConformiteQualificationConformite.prototype, "qualification", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../niveau-conformite/niveau-conformite.entity').NiveauConformite }),
    (0, typeorm_1.ManyToOne)('NiveauConformite', { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'niveauConformiteId' }),
    __metadata("design:type", Object)
], NiveauDeConformiteQualificationConformite.prototype, "niveau", void 0);
exports.NiveauDeConformiteQualificationConformite = NiveauDeConformiteQualificationConformite = __decorate([
    (0, typeorm_1.Entity)()
], NiveauDeConformiteQualificationConformite);
//# sourceMappingURL=niveau-de-conformite-qualification-conformite.entity.js.map