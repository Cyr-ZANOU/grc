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
const statut_campagne_enum_1 = require("../common/enums/statut-campagne.enum");
let CampagneEvaluationService = class CampagneEvaluationService {
    campagneRepository;
    constructor(campagneRepository) {
        this.campagneRepository = campagneRepository;
    }
    async verifierValiditeCampagne(statut, dateFinStr, idExclude) {
        if (statut === statut_campagne_enum_1.StatutCampagne.EN_COURS) {
            const qb = this.campagneRepository.createQueryBuilder('c')
                .where('c.statut = :statut', { statut: statut_campagne_enum_1.StatutCampagne.EN_COURS });
            if (idExclude) {
                qb.andWhere('c.id != :id', { id: idExclude });
            }
            const existCampagne = await qb.getOne();
            if (existCampagne) {
                throw new common_1.BadRequestException("Une autre campagne est déjà En Cours. Veuillez la terminer ou l'annuler avant d'en lancer ou d'en rouvrir une autre.");
            }
        }
        if (dateFinStr && (statut === statut_campagne_enum_1.StatutCampagne.EN_COURS || !statut)) {
            const dateFin = new Date(dateFinStr);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (dateFin < today) {
                throw new common_1.BadRequestException("La date de fin ne peut pas être dans le passé.");
            }
        }
    }
    async create(createDto) {
        await this.verifierValiditeCampagne(createDto.statut || statut_campagne_enum_1.StatutCampagne.EN_COURS, createDto.dateFin);
        const etape = this.campagneRepository.create(createDto);
        return this.campagneRepository.save(etape);
    }
    findAll() {
        return this.campagneRepository.find({ order: { dateDebut: 'DESC' } });
    }
    findOne(id) {
        return this.campagneRepository.findOne({ where: { id } });
    }
    async update(id, updateDto) {
        const etape = await this.findOne(id);
        if (!etape) {
            throw new common_1.NotFoundException(`Campagne #${id} non trouvée`);
        }
        const futurStatut = updateDto.statut || etape.statut;
        const futurDateFin = updateDto.dateFin || etape.dateFin;
        await this.verifierValiditeCampagne(futurStatut, futurDateFin, id);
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