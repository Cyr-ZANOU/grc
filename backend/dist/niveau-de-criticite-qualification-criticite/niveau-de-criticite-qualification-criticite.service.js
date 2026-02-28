"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NiveauDeCriticiteQualificationCriticiteService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const niveau_de_criticite_qualification_criticite_entity_1 = require("./niveau-de-criticite-qualification-criticite.entity");
let NiveauDeCriticiteQualificationCriticiteService = class NiveauDeCriticiteQualificationCriticiteService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    findAll() {
        return this.repository.find();
    }
    findOne(id) {
        return this.repository.findOneBy({ id });
    }
    create(createDto) {
        const entity = this.repository.create(createDto);
        return this.repository.save(entity);
    }
    async update(id, updateDto) {
        await this.repository.update(id, updateDto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.repository.delete(id);
    }
};
exports.NiveauDeCriticiteQualificationCriticiteService = NiveauDeCriticiteQualificationCriticiteService;
exports.NiveauDeCriticiteQualificationCriticiteService = NiveauDeCriticiteQualificationCriticiteService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(niveau_de_criticite_qualification_criticite_entity_1.NiveauDeCriticiteQualificationCriticite)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], NiveauDeCriticiteQualificationCriticiteService);
//# sourceMappingURL=niveau-de-criticite-qualification-criticite.service.js.map