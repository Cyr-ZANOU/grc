"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EtapeMiseEnConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const etape_mise_en_conformite_service_1 = require("./etape-mise-en-conformite.service");
const etape_mise_en_conformite_controller_1 = require("./etape-mise-en-conformite.controller");
const etape_mise_en_conformite_entity_1 = require("./etape-mise-en-conformite.entity");
let EtapeMiseEnConformiteModule = class EtapeMiseEnConformiteModule {
};
exports.EtapeMiseEnConformiteModule = EtapeMiseEnConformiteModule;
exports.EtapeMiseEnConformiteModule = EtapeMiseEnConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([etape_mise_en_conformite_entity_1.EtapeMiseEnConformite])],
        controllers: [etape_mise_en_conformite_controller_1.EtapeMiseEnConformiteController],
        providers: [etape_mise_en_conformite_service_1.EtapeMiseEnConformiteService]
    })
], EtapeMiseEnConformiteModule);
//# sourceMappingURL=etape-mise-en-conformite.module.js.map