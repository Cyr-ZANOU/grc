"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CriticiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const criticite_service_1 = require("./criticite.service");
const criticite_controller_1 = require("./criticite.controller");
const criticite_entity_1 = require("./criticite.entity");
let CriticiteModule = class CriticiteModule {
};
exports.CriticiteModule = CriticiteModule;
exports.CriticiteModule = CriticiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([criticite_entity_1.Criticite])],
        controllers: [criticite_controller_1.CriticiteController],
        providers: [criticite_service_1.CriticiteService]
    })
], CriticiteModule);
//# sourceMappingURL=criticite.module.js.map