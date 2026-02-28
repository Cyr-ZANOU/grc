"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EtapeMesureDeConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const etape_mesure_de_conformite_service_1 = require("./etape-mesure-de-conformite.service");
const etape_mesure_de_conformite_controller_1 = require("./etape-mesure-de-conformite.controller");
const etape_mesure_de_conformite_entity_1 = require("./etape-mesure-de-conformite.entity");
let EtapeMesureDeConformiteModule = class EtapeMesureDeConformiteModule {
};
exports.EtapeMesureDeConformiteModule = EtapeMesureDeConformiteModule;
exports.EtapeMesureDeConformiteModule = EtapeMesureDeConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([etape_mesure_de_conformite_entity_1.EtapeMesureDeConformite])],
        controllers: [etape_mesure_de_conformite_controller_1.EtapeMesureDeConformiteController],
        providers: [etape_mesure_de_conformite_service_1.EtapeMesureDeConformiteService]
    })
], EtapeMesureDeConformiteModule);
//# sourceMappingURL=etape-mesure-de-conformite.module.js.map