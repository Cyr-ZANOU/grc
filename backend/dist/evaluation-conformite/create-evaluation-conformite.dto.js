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
exports.CreateEvaluationConformiteDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const statut_evaluation_enum_1 = require("../common/enums/statut-evaluation.enum");
class CreateEvaluationConformiteDto {
    ordre;
    dateEvaluation;
    actifId;
    campagneId;
    statut;
}
exports.CreateEvaluationConformiteDto = CreateEvaluationConformiteDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], CreateEvaluationConformiteDto.prototype, "ordre", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Date)
], CreateEvaluationConformiteDto.prototype, "dateEvaluation", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateEvaluationConformiteDto.prototype, "actifId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateEvaluationConformiteDto.prototype, "campagneId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: statut_evaluation_enum_1.StatutEvaluation }),
    __metadata("design:type", String)
], CreateEvaluationConformiteDto.prototype, "statut", void 0);
//# sourceMappingURL=create-evaluation-conformite.dto.js.map