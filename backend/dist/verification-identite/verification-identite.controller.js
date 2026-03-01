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
exports.VerificationIdentiteController = void 0;
const common_1 = require("@nestjs/common");
const verification_identite_service_1 = require("./verification-identite.service");
let VerificationIdentiteController = class VerificationIdentiteController {
    verificationIdentiteService;
    constructor(verificationIdentiteService) {
        this.verificationIdentiteService = verificationIdentiteService;
    }
    verifyConnection(body) {
        if (!body.identifiant || !body.motDePasse) {
            throw new common_1.BadRequestException("Les champs 'identifiant' et 'motDePasse' sont requis.");
        }
        return this.verificationIdentiteService.verifyConnection(body.identifiant, body.motDePasse);
    }
    lookupIdentity(identifiant) {
        if (!identifiant) {
            throw new common_1.BadRequestException("Veuillez fournir un paramètre 'identifiant' (NPI ou Email) dans l'URL.");
        }
        return this.verificationIdentiteService.lookupIdentity(identifiant);
    }
};
exports.VerificationIdentiteController = VerificationIdentiteController;
__decorate([
    (0, common_1.Post)('verify'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], VerificationIdentiteController.prototype, "verifyConnection", null);
__decorate([
    (0, common_1.Get)('lookup'),
    __param(0, (0, common_1.Query)('identifiant')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VerificationIdentiteController.prototype, "lookupIdentity", null);
exports.VerificationIdentiteController = VerificationIdentiteController = __decorate([
    (0, common_1.Controller)('verification-identite'),
    __metadata("design:paramtypes", [verification_identite_service_1.VerificationIdentiteService])
], VerificationIdentiteController);
//# sourceMappingURL=verification-identite.controller.js.map