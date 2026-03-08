"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvaluationConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const evaluation_conformite_service_1 = require("./evaluation-conformite.service");
const evaluation_conformite_controller_1 = require("./evaluation-conformite.controller");
const evaluation_conformite_entity_1 = require("./evaluation-conformite.entity");
const note_conformite_entity_1 = require("../note-conformite/note-conformite.entity");
const qualification_conformite_entity_1 = require("../qualification-conformite/qualification-conformite.entity");
let EvaluationConformiteModule = class EvaluationConformiteModule {
};
exports.EvaluationConformiteModule = EvaluationConformiteModule;
exports.EvaluationConformiteModule = EvaluationConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([evaluation_conformite_entity_1.EvaluationConformite, note_conformite_entity_1.NoteConformite, qualification_conformite_entity_1.QualificationConformite])],
        controllers: [evaluation_conformite_controller_1.EvaluationConformiteController],
        providers: [evaluation_conformite_service_1.EvaluationConformiteService]
    })
], EvaluationConformiteModule);
//# sourceMappingURL=evaluation-conformite.module.js.map