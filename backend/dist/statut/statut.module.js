"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatutModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const statut_service_1 = require("./statut.service");
const statut_controller_1 = require("./statut.controller");
const statut_entity_1 = require("./statut.entity");
let StatutModule = class StatutModule {
};
exports.StatutModule = StatutModule;
exports.StatutModule = StatutModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([statut_entity_1.Statut])],
        controllers: [statut_controller_1.StatutController],
        providers: [statut_service_1.StatutService]
    })
], StatutModule);
//# sourceMappingURL=statut.module.js.map