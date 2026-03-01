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
exports.QualificationCriticite = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let QualificationCriticite = class QualificationCriticite {
    id;
    question;
    description;
    criticite;
};
exports.QualificationCriticite = QualificationCriticite;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], QualificationCriticite.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], QualificationCriticite.prototype, "question", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], QualificationCriticite.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../criticite/criticite.entity').Criticite }),
    (0, typeorm_1.ManyToOne)('Criticite', 'qualifications', { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'criticiteId' }),
    __metadata("design:type", Object)
], QualificationCriticite.prototype, "criticite", void 0);
exports.QualificationCriticite = QualificationCriticite = __decorate([
    (0, typeorm_1.Entity)()
], QualificationCriticite);
//# sourceMappingURL=qualification-criticite.entity.js.map