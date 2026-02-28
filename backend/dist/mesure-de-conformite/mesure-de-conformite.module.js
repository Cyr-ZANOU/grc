"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MesureDeConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mesure_de_conformite_service_1 = require("./mesure-de-conformite.service");
const mesure_de_conformite_controller_1 = require("./mesure-de-conformite.controller");
const mesure_de_conformite_entity_1 = require("./mesure-de-conformite.entity");
let MesureDeConformiteModule = class MesureDeConformiteModule {
};
exports.MesureDeConformiteModule = MesureDeConformiteModule;
exports.MesureDeConformiteModule = MesureDeConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([mesure_de_conformite_entity_1.MesureDeConformite])],
        controllers: [mesure_de_conformite_controller_1.MesureDeConformiteController],
        providers: [mesure_de_conformite_service_1.MesureDeConformiteService]
    })
], MesureDeConformiteModule);
//# sourceMappingURL=mesure-de-conformite.module.js.map