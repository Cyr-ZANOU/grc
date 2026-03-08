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
exports.EvaluationCriticiteController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const evaluation_criticite_service_1 = require("./evaluation-criticite.service");
const evaluation_criticite_entity_1 = require("./evaluation-criticite.entity");
const create_evaluation_criticite_dto_1 = require("./create-evaluation-criticite.dto");
let EvaluationCriticiteController = class EvaluationCriticiteController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(createDto) {
        return this.service.create(createDto);
    }
    saveNote(dto) {
        return this.service.saveNote(dto);
    }
    findAll() {
        return this.service.findAll();
    }
    findByActif(actifId) {
        return this.service.findByActif(actifId);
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
exports.EvaluationCriticiteController = EvaluationCriticiteController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer un element' }),
    (0, swagger_1.ApiResponse)({ type: evaluation_criticite_entity_1.EvaluationCriticite }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_evaluation_criticite_dto_1.CreateEvaluationCriticiteDto]),
    __metadata("design:returntype", void 0)
], EvaluationCriticiteController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('save-note'),
    (0, swagger_1.ApiOperation)({ summary: 'Enregistrer une note et créer evaluation si necessaire' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EvaluationCriticiteController.prototype, "saveNote", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister tous les elements' }),
    (0, swagger_1.ApiResponse)({ type: [evaluation_criticite_entity_1.EvaluationCriticite] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EvaluationCriticiteController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('actif/:actifId'),
    (0, swagger_1.ApiOperation)({ summary: 'Lister les évaluations par actif' }),
    (0, swagger_1.ApiResponse)({ type: [evaluation_criticite_entity_1.EvaluationCriticite] }),
    __param(0, (0, common_1.Param)('actifId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EvaluationCriticiteController.prototype, "findByActif", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Récupérer un element par uuid' }),
    (0, swagger_1.ApiResponse)({ type: evaluation_criticite_entity_1.EvaluationCriticite }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EvaluationCriticiteController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Mettre à jour un element' }),
    (0, swagger_1.ApiResponse)({ type: evaluation_criticite_entity_1.EvaluationCriticite }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], EvaluationCriticiteController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer un element' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EvaluationCriticiteController.prototype, "remove", null);
exports.EvaluationCriticiteController = EvaluationCriticiteController = __decorate([
    (0, swagger_1.ApiTags)('EvaluationCriticite'),
    (0, common_1.Controller)('evaluation-criticite'),
    __metadata("design:paramtypes", [evaluation_criticite_service_1.EvaluationCriticiteService])
], EvaluationCriticiteController);
//# sourceMappingURL=evaluation-criticite.controller.js.map