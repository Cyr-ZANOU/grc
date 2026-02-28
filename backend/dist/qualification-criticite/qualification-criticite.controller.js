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
exports.QualificationCriticiteController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const qualification_criticite_service_1 = require("./qualification-criticite.service");
const qualification_criticite_entity_1 = require("./qualification-criticite.entity");
const create_qualification_criticite_dto_1 = require("./create-qualification-criticite.dto");
let QualificationCriticiteController = class QualificationCriticiteController {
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
exports.QualificationCriticiteController = QualificationCriticiteController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer un element' }),
    (0, swagger_1.ApiResponse)({ type: qualification_criticite_entity_1.QualificationCriticite }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_qualification_criticite_dto_1.CreateQualificationCriticiteDto]),
    __metadata("design:returntype", void 0)
], QualificationCriticiteController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister tous les elements' }),
    (0, swagger_1.ApiResponse)({ type: [qualification_criticite_entity_1.QualificationCriticite] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QualificationCriticiteController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Récupérer un element par uuid' }),
    (0, swagger_1.ApiResponse)({ type: qualification_criticite_entity_1.QualificationCriticite }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], QualificationCriticiteController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Mettre à jour un element' }),
    (0, swagger_1.ApiResponse)({ type: qualification_criticite_entity_1.QualificationCriticite }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], QualificationCriticiteController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer un element' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], QualificationCriticiteController.prototype, "remove", null);
exports.QualificationCriticiteController = QualificationCriticiteController = __decorate([
    (0, swagger_1.ApiTags)('QualificationCriticite'),
    (0, common_1.Controller)('qualification-criticite'),
    __metadata("design:paramtypes", [qualification_criticite_service_1.QualificationCriticiteService])
], QualificationCriticiteController);
//# sourceMappingURL=qualification-criticite.controller.js.map