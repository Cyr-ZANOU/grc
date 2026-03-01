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
exports.NiveauDeConformiteQualificationConformiteController = void 0;
const common_1 = require("@nestjs/common");
const niveau_de_conformite_qualification_conformite_service_1 = require("./niveau-de-conformite-qualification-conformite.service");
const create_niveau_de_conformite_qualification_conformite_dto_1 = require("./create-niveau-de-conformite-qualification-conformite.dto");
let NiveauDeConformiteQualificationConformiteController = class NiveauDeConformiteQualificationConformiteController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(dto) {
        return this.service.create(dto);
    }
    findAll() {
        return this.service.findAll();
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    update(id, dto) {
        return this.service.update(id, dto);
    }
    remove(id) {
        return this.service.remove(id);
    }
};
exports.NiveauDeConformiteQualificationConformiteController = NiveauDeConformiteQualificationConformiteController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_niveau_de_conformite_qualification_conformite_dto_1.CreateNiveauDeConformiteQualificationConformiteDto]),
    __metadata("design:returntype", void 0)
], NiveauDeConformiteQualificationConformiteController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NiveauDeConformiteQualificationConformiteController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NiveauDeConformiteQualificationConformiteController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], NiveauDeConformiteQualificationConformiteController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NiveauDeConformiteQualificationConformiteController.prototype, "remove", null);
exports.NiveauDeConformiteQualificationConformiteController = NiveauDeConformiteQualificationConformiteController = __decorate([
    (0, common_1.Controller)('niveau-de-conformite-qualification-conformite'),
    __metadata("design:paramtypes", [niveau_de_conformite_qualification_conformite_service_1.NiveauDeConformiteQualificationConformiteService])
], NiveauDeConformiteQualificationConformiteController);
//# sourceMappingURL=niveau-de-conformite-qualification-conformite.controller.js.map