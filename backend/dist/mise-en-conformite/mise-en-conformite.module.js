"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiseEnConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mise_en_conformite_service_1 = require("./mise-en-conformite.service");
const mise_en_conformite_controller_1 = require("./mise-en-conformite.controller");
const mise_en_conformite_entity_1 = require("./mise-en-conformite.entity");
let MiseEnConformiteModule = class MiseEnConformiteModule {
};
exports.MiseEnConformiteModule = MiseEnConformiteModule;
exports.MiseEnConformiteModule = MiseEnConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([mise_en_conformite_entity_1.MiseEnConformite])],
        controllers: [mise_en_conformite_controller_1.MiseEnConformiteController],
        providers: [mise_en_conformite_service_1.MiseEnConformiteService]
    })
], MiseEnConformiteModule);
//# sourceMappingURL=mise-en-conformite.module.js.map