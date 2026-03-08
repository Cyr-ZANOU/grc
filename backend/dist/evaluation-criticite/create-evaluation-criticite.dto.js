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
exports.CreateEvaluationCriticiteDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const statut_evaluation_enum_1 = require("../common/enums/statut-evaluation.enum");
class CreateEvaluationCriticiteDto {
    ordre;
    dateEvaluation;
    actifId;
    campagneId;
    statut;
}
exports.CreateEvaluationCriticiteDto = CreateEvaluationCriticiteDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], CreateEvaluationCriticiteDto.prototype, "ordre", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Date)
], CreateEvaluationCriticiteDto.prototype, "dateEvaluation", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateEvaluationCriticiteDto.prototype, "actifId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateEvaluationCriticiteDto.prototype, "campagneId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: statut_evaluation_enum_1.StatutEvaluation }),
    __metadata("design:type", String)
], CreateEvaluationCriticiteDto.prototype, "statut", void 0);
//# sourceMappingURL=create-evaluation-criticite.dto.js.map