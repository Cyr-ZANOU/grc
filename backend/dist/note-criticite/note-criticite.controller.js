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
exports.NoteCriticiteController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const note_criticite_service_1 = require("./note-criticite.service");
const note_criticite_entity_1 = require("./note-criticite.entity");
const create_note_criticite_dto_1 = require("./create-note-criticite.dto");
let NoteCriticiteController = class NoteCriticiteController {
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
    findByEvaluationId(evaluationId) {
        return this.service.findByEvaluationId(evaluationId);
    }
    update(id, updateDto) {
        return this.service.update(id, updateDto);
    }
    remove(id) {
        return this.service.remove(id);
    }
};
exports.NoteCriticiteController = NoteCriticiteController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Créer un element' }),
    (0, swagger_1.ApiResponse)({ type: note_criticite_entity_1.NoteCriticite }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_note_criticite_dto_1.CreateNoteCriticiteDto]),
    __metadata("design:returntype", void 0)
], NoteCriticiteController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister tous les elements' }),
    (0, swagger_1.ApiResponse)({ type: [note_criticite_entity_1.NoteCriticite] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NoteCriticiteController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Récupérer un element par uuid' }),
    (0, swagger_1.ApiResponse)({ type: note_criticite_entity_1.NoteCriticite }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NoteCriticiteController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('evaluation/:evaluationId'),
    (0, swagger_1.ApiOperation)({ summary: 'Lister les notes par evaluation' }),
    (0, swagger_1.ApiResponse)({ type: [note_criticite_entity_1.NoteCriticite] }),
    __param(0, (0, common_1.Param)('evaluationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NoteCriticiteController.prototype, "findByEvaluationId", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Mettre à jour un element' }),
    (0, swagger_1.ApiResponse)({ type: note_criticite_entity_1.NoteCriticite }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], NoteCriticiteController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Supprimer un element' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NoteCriticiteController.prototype, "remove", null);
exports.NoteCriticiteController = NoteCriticiteController = __decorate([
    (0, swagger_1.ApiTags)('NoteCriticite'),
    (0, common_1.Controller)('note-criticite'),
    __metadata("design:paramtypes", [note_criticite_service_1.NoteCriticiteService])
], NoteCriticiteController);
//# sourceMappingURL=note-criticite.controller.js.map