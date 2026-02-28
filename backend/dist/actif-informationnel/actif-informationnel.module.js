"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActifInformationnelModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const actif_informationnel_service_1 = require("./actif-informationnel.service");
const actif_informationnel_controller_1 = require("./actif-informationnel.controller");
const actif_informationnel_entity_1 = require("./actif-informationnel.entity");
let ActifInformationnelModule = class ActifInformationnelModule {
};
exports.ActifInformationnelModule = ActifInformationnelModule;
exports.ActifInformationnelModule = ActifInformationnelModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([actif_informationnel_entity_1.ActifInformationnel])],
        controllers: [actif_informationnel_controller_1.ActifInformationnelController],
        providers: [actif_informationnel_service_1.ActifInformationnelService]
    })
], ActifInformationnelModule);
//# sourceMappingURL=actif-informationnel.module.js.map