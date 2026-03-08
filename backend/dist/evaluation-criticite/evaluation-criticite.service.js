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
exports.EvaluationCriticiteService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const evaluation_criticite_entity_1 = require("./evaluation-criticite.entity");
const note_criticite_entity_1 = require("../note-criticite/note-criticite.entity");
const qualification_criticite_entity_1 = require("../qualification-criticite/qualification-criticite.entity");
const statut_evaluation_enum_1 = require("../common/enums/statut-evaluation.enum");
let EvaluationCriticiteService = class EvaluationCriticiteService {
    repository;
    noteRepository;
    qualificationRepository;
    constructor(repository, noteRepository, qualificationRepository) {
        this.repository = repository;
        this.noteRepository = noteRepository;
        this.qualificationRepository = qualificationRepository;
    }
    findAll() {
        return this.repository.find();
    }
    async findByActif(actifId) {
        const evaluations = await this.repository.find({
            where: { actifId },
            relations: ['campagne'],
            order: { dateEvaluation: 'DESC' }
        });
        const totalQualifications = await this.qualificationRepository.count();
        return Promise.all(evaluations.map(async (evalItem) => {
            const noteCount = await this.noteRepository.count({ where: { evaluationId: evalItem.id } });
            return {
                ...evalItem,
                progression: totalQualifications > 0 ? Math.round((noteCount / totalQualifications) * 100) : 0,
                noteCount,
                totalQualifications
            };
        }));
    }
    findOne(id) {
        return this.repository.findOneBy({ id });
    }
    async create(createDto) {
        if (createDto.actifId && createDto.campagneId) {
            const existing = await this.repository.findOne({
                where: { actifId: createDto.actifId, campagneId: createDto.campagneId }
            });
            if (existing) {
                throw new common_1.BadRequestException("Une évaluation de criticité existe déjà pour cet actif dans cette campagne.");
            }
        }
        const entity = this.repository.create(createDto);
        return this.repository.save(entity);
    }
    async update(id, updateDto) {
        if (updateDto.statut === statut_evaluation_enum_1.StatutEvaluation.A_VALIDER || updateDto.statut === statut_evaluation_enum_1.StatutEvaluation.VALIDEE) {
            const notes = await this.noteRepository.find({ where: { evaluationId: id } });
            const totalQualifications = await this.qualificationRepository.count();
            if (notes.length < totalQualifications) {
                throw new common_1.BadRequestException(`Impossible de valider : l'évaluation est incomplète. (${notes.length}/${totalQualifications} notes saisies)`);
            }
            if (notes.length === 0) {
                throw new common_1.BadRequestException("Impossible de valider : l'évaluation ne contient aucune note.");
            }
            const missingValues = notes.filter(n => n.valeur === null || n.valeur === undefined);
            if (missingValues.length > 0) {
                throw new common_1.BadRequestException("Impossible de valider : toutes les notes de criticité doivent avoir une valeur.");
            }
        }
        await this.repository.update(id, updateDto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.repository.delete(id);
    }
    async saveNote(dto) {
        let evaluation = await this.repository.findOne({
            where: { actifId: dto.actifId, campagneId: dto.campagneId }
        });
        if (!evaluation) {
            evaluation = this.repository.create({
                actifId: dto.actifId,
                campagneId: dto.campagneId,
                statut: statut_evaluation_enum_1.StatutEvaluation.EN_COURS,
                dateEvaluation: new Date()
            });
            evaluation = await this.repository.save(evaluation);
        }
        const existingNotes = await this.noteRepository.find({
            where: { evaluationId: evaluation.id },
            relations: ['niveauQualification', 'niveauQualification.qualification']
        });
        let targetNote = existingNotes.find(n => n.niveauQualification?.qualification?.id === dto.qualificationId ||
            n.niveauQualification?.qualificationCriticiteId === dto.qualificationId);
        if (targetNote) {
            targetNote.valeur = dto.valeur;
            targetNote.dateNote = new Date();
            const updatedNote = {
                ...targetNote,
                niveauQualification: { id: dto.niveauQualificationId }
            };
            await this.noteRepository.save(updatedNote);
        }
        else {
            const newNote = this.noteRepository.create({
                evaluationId: evaluation.id,
                valeur: dto.valeur,
                dateNote: new Date(),
                niveauQualification: { id: dto.niveauQualificationId }
            });
            await this.noteRepository.save(newNote);
        }
        return evaluation;
    }
};
exports.EvaluationCriticiteService = EvaluationCriticiteService;
exports.EvaluationCriticiteService = EvaluationCriticiteService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(evaluation_criticite_entity_1.EvaluationCriticite)),
    __param(1, (0, typeorm_1.InjectRepository)(note_criticite_entity_1.NoteCriticite)),
    __param(2, (0, typeorm_1.InjectRepository)(qualification_criticite_entity_1.QualificationCriticite)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], EvaluationCriticiteService);
//# sourceMappingURL=evaluation-criticite.service.js.map