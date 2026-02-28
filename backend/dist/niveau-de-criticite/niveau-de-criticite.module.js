"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NiveauDeCriticiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const niveau_de_criticite_service_1 = require("./niveau-de-criticite.service");
const niveau_de_criticite_controller_1 = require("./niveau-de-criticite.controller");
const niveau_de_criticite_entity_1 = require("./niveau-de-criticite.entity");
let NiveauDeCriticiteModule = class NiveauDeCriticiteModule {
};
exports.NiveauDeCriticiteModule = NiveauDeCriticiteModule;
exports.NiveauDeCriticiteModule = NiveauDeCriticiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([niveau_de_criticite_entity_1.NiveauDeCriticite])],
        controllers: [niveau_de_criticite_controller_1.NiveauDeCriticiteController],
        providers: [niveau_de_criticite_service_1.NiveauDeCriticiteService]
    })
], NiveauDeCriticiteModule);
//# sourceMappingURL=niveau-de-criticite.module.js.map