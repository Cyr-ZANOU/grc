"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvaluationCriticiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const evaluation_criticite_service_1 = require("./evaluation-criticite.service");
const evaluation_criticite_controller_1 = require("./evaluation-criticite.controller");
const evaluation_criticite_entity_1 = require("./evaluation-criticite.entity");
const note_criticite_entity_1 = require("../note-criticite/note-criticite.entity");
const qualification_criticite_entity_1 = require("../qualification-criticite/qualification-criticite.entity");
let EvaluationCriticiteModule = class EvaluationCriticiteModule {
};
exports.EvaluationCriticiteModule = EvaluationCriticiteModule;
exports.EvaluationCriticiteModule = EvaluationCriticiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([evaluation_criticite_entity_1.EvaluationCriticite, note_criticite_entity_1.NoteCriticite, qualification_criticite_entity_1.QualificationCriticite])],
        controllers: [evaluation_criticite_controller_1.EvaluationCriticiteController],
        providers: [evaluation_criticite_service_1.EvaluationCriticiteService]
    })
], EvaluationCriticiteModule);
//# sourceMappingURL=evaluation-criticite.module.js.map