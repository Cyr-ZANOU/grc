"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteCriticiteModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const note_criticite_service_1 = require("./note-criticite.service");
const note_criticite_controller_1 = require("./note-criticite.controller");
const note_criticite_entity_1 = require("./note-criticite.entity");
let NoteCriticiteModule = class NoteCriticiteModule {
};
exports.NoteCriticiteModule = NoteCriticiteModule;
exports.NoteCriticiteModule = NoteCriticiteModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([note_criticite_entity_1.NoteCriticite])],
        controllers: [note_criticite_controller_1.NoteCriticiteController],
        providers: [note_criticite_service_1.NoteCriticiteService]
    })
], NoteCriticiteModule);
//# sourceMappingURL=note-criticite.module.js.map