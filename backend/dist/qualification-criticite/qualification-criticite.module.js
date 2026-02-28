"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QualificationCriticiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const qualification_criticite_service_1 = require("./qualification-criticite.service");
const qualification_criticite_controller_1 = require("./qualification-criticite.controller");
const qualification_criticite_entity_1 = require("./qualification-criticite.entity");
let QualificationCriticiteModule = class QualificationCriticiteModule {
};
exports.QualificationCriticiteModule = QualificationCriticiteModule;
exports.QualificationCriticiteModule = QualificationCriticiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([qualification_criticite_entity_1.QualificationCriticite])],
        controllers: [qualification_criticite_controller_1.QualificationCriticiteController],
        providers: [qualification_criticite_service_1.QualificationCriticiteService]
    })
], QualificationCriticiteModule);
//# sourceMappingURL=qualification-criticite.module.js.map