"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NiveauDeConformiteQualificationConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const niveau_de_conformite_qualification_conformite_service_1 = require("./niveau-de-conformite-qualification-conformite.service");
const niveau_de_conformite_qualification_conformite_controller_1 = require("./niveau-de-conformite-qualification-conformite.controller");
const niveau_de_conformite_qualification_conformite_entity_1 = require("./niveau-de-conformite-qualification-conformite.entity");
let NiveauDeConformiteQualificationConformiteModule = class NiveauDeConformiteQualificationConformiteModule {
};
exports.NiveauDeConformiteQualificationConformiteModule = NiveauDeConformiteQualificationConformiteModule;
exports.NiveauDeConformiteQualificationConformiteModule = NiveauDeConformiteQualificationConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([niveau_de_conformite_qualification_conformite_entity_1.NiveauDeConformiteQualificationConformite])],
        controllers: [niveau_de_conformite_qualification_conformite_controller_1.NiveauDeConformiteQualificationConformiteController],
        providers: [niveau_de_conformite_qualification_conformite_service_1.NiveauDeConformiteQualificationConformiteService],
        exports: [niveau_de_conformite_qualification_conformite_service_1.NiveauDeConformiteQualificationConformiteService],
    })
], NiveauDeConformiteQualificationConformiteModule);
//# sourceMappingURL=niveau-de-conformite-qualification-conformite.module.js.map