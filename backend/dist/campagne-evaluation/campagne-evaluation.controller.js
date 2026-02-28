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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CampagneEvaluationController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const campagne_evaluation_service_1 = require("./campagne-evaluation.service");
const campagne_evaluation_entity_1 = require("./campagne-evaluation.entity");
const create_campagne_evaluation_dto_1 = require("./create-campagne-evaluation.dto");
let CampagneEvaluationController = class CampagneEvaluationController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(createDto) {
        return this.service.create(createDto);
    }
    findAll() {
        return this.service.findAll();
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    update(id, updateDto) {
        return this.service.update(id, updateDto);
    }
    remove(id) {
        return this.service.remove(id);
    }
};
exports.CampagneEvaluationController = CampagneEvaluationController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer un element' }),
    (0, swagger_1.ApiResponse)({ type: campagne_evaluation_entity_1.CampagneEvaluation }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_campagne_evaluation_dto_1.CreateCampagneEvaluationDto]),
    __metadata("design:returntype", void 0)
], CampagneEvaluationController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister tous les elements' }),
    (0, swagger_1.ApiResponse)({ type: [campagne_evaluation_entity_1.CampagneEvaluation] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CampagneEvaluationController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Récupérer un element par uuid' }),
    (0, swagger_1.ApiResponse)({ type: campagne_evaluation_entity_1.CampagneEvaluation }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CampagneEvaluationController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Mettre à jour un element' }),
    (0, swagger_1.ApiResponse)({ type: campagne_evaluation_entity_1.CampagneEvaluation }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CampagneEvaluationController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer un element' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CampagneEvaluationController.prototype, "remove", null);
exports.CampagneEvaluationController = CampagneEvaluationController = __decorate([
    (0, swagger_1.ApiTags)('CampagneEvaluation'),
    (0, common_1.Controller)('campagne-evaluation'),
    __metadata("design:paramtypes", [campagne_evaluation_service_1.CampagneEvaluationService])
], CampagneEvaluationController);
//# sourceMappingURL=campagne-evaluation.controller.js.map