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
exports.CampagneEvaluationService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const campagne_evaluation_entity_1 = require("./campagne-evaluation.entity");
let CampagneEvaluationService = class CampagneEvaluationService {
    campagneRepository;
    constructor(campagneRepository) {
        this.campagneRepository = campagneRepository;
    }
    create(createDto) {
        const etape = this.campagneRepository.create(createDto);
        return this.campagneRepository.save(etape);
    }
    findAll() {
        return this.campagneRepository.find();
    }
    findOne(id) {
        return this.campagneRepository.findOne({ where: { id } });
    }
    async update(id, updateDto) {
        const etape = await this.findOne(id);
        if (!etape) {
            throw new common_1.NotFoundException(`Campagne #${id} non trouvée`);
        }
        const updated = Object.assign(etape, updateDto);
        return this.campagneRepository.save(updated);
    }
    async remove(id) {
        const etape = await this.findOne(id);
        if (!etape) {
            throw new common_1.NotFoundException(`Campagne #${id} non trouvée`);
        }
        return this.campagneRepository.remove(etape);
    }
};
exports.CampagneEvaluationService = CampagneEvaluationService;
exports.CampagneEvaluationService = CampagneEvaluationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(campagne_evaluation_entity_1.CampagneEvaluation)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CampagneEvaluationService);
//# sourceMappingURL=campagne-evaluation.service.js.map