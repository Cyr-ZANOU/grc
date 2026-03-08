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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiseEnConformite = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const statut_mise_en_conformite_enum_1 = require("../common/enums/statut-mise-en-conformite.enum");
let MiseEnConformite = class MiseEnConformite {
    id;
    description;
    dateCible;
    dateRealisation;
    statut;
};
exports.MiseEnConformite = MiseEnConformite;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], MiseEnConformite.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], MiseEnConformite.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], MiseEnConformite.prototype, "dateCible", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], MiseEnConformite.prototype, "dateRealisation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: statut_mise_en_conformite_enum_1.StatutMiseEnConformite }),
    (0, typeorm_1.Column)({ type: 'enum', enum: statut_mise_en_conformite_enum_1.StatutMiseEnConformite, default: statut_mise_en_conformite_enum_1.StatutMiseEnConformite.EN_COURS }),
    __metadata("design:type", String)
], MiseEnConformite.prototype, "statut", void 0);
exports.MiseEnConformite = MiseEnConformite = __decorate([
    (0, typeorm_1.Entity)()
], MiseEnConformite);
//# sourceMappingURL=mise-en-conformite.entity.js.map