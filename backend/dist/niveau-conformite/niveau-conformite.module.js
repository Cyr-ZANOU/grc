"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NiveauConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const niveau_conformite_service_1 = require("./niveau-conformite.service");
const niveau_conformite_controller_1 = require("./niveau-conformite.controller");
const niveau_conformite_entity_1 = require("./niveau-conformite.entity");
let NiveauConformiteModule = class NiveauConformiteModule {
};
exports.NiveauConformiteModule = NiveauConformiteModule;
exports.NiveauConformiteModule = NiveauConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([niveau_conformite_entity_1.NiveauConformite])],
        controllers: [niveau_conformite_controller_1.NiveauConformiteController],
        providers: [niveau_conformite_service_1.NiveauConformiteService],
        exports: [niveau_conformite_service_1.NiveauConformiteService],
    })
], NiveauConformiteModule);
//# sourceMappingURL=niveau-conformite.module.js.map