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
exports.ActifInformationnel = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let ActifInformationnel = class ActifInformationnel {
    id;
    nom;
    description;
    type;
    organisationId;
    organisation;
};
exports.ActifInformationnel = ActifInformationnel;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ActifInformationnel.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ActifInformationnel.prototype, "nom", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ActifInformationnel.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], ActifInformationnel.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'organisationId', nullable: true }),
    __metadata("design:type", String)
], ActifInformationnel.prototype, "organisationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => require('../organisation/organisation.entity').Organisation }),
    (0, typeorm_1.ManyToOne)('Organisation', { eager: true, nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'organisationId' }),
    __metadata("design:type", Object)
], ActifInformationnel.prototype, "organisation", void 0);
exports.ActifInformationnel = ActifInformationnel = __decorate([
    (0, typeorm_1.Entity)()
], ActifInformationnel);
//# sourceMappingURL=actif-informationnel.entity.js.map