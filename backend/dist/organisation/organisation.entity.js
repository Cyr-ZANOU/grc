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
exports.Organisation = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
let Organisation = class Organisation {
    id;
    nom;
    parent;
    children;
    dateCreation;
};
exports.Organisation = Organisation;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Organisation.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], Organisation.prototype, "nom", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => Organisation, required: false }),
    (0, typeorm_1.ManyToOne)(() => Organisation, (organisation) => organisation.children, { nullable: true }),
    __metadata("design:type", Organisation)
], Organisation.prototype, "parent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [Organisation], required: false }),
    (0, typeorm_1.OneToMany)(() => Organisation, (organisation) => organisation.parent),
    __metadata("design:type", Array)
], Organisation.prototype, "children", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Organisation.prototype, "dateCreation", void 0);
exports.Organisation = Organisation = __decorate([
    (0, typeorm_1.Entity)()
], Organisation);
//# sourceMappingURL=organisation.entity.js.map