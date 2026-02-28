"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteConformiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const note_conformite_service_1 = require("./note-conformite.service");
const note_conformite_controller_1 = require("./note-conformite.controller");
const note_conformite_entity_1 = require("./note-conformite.entity");
let NoteConformiteModule = class NoteConformiteModule {
};
exports.NoteConformiteModule = NoteConformiteModule;
exports.NoteConformiteModule = NoteConformiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([note_conformite_entity_1.NoteConformite])],
        controllers: [note_conformite_controller_1.NoteConformiteController],
        providers: [note_conformite_service_1.NoteConformiteService]
    })
], NoteConformiteModule);
//# sourceMappingURL=note-conformite.module.js.map