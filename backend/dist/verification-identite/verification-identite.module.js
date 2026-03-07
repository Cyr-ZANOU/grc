"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerificationIdentiteModule = void 0;
const common_1 = require("@nestjs/common");
const verification_identite_controller_1 = require("./verification-identite.controller");
const verification_identite_service_1 = require("./verification-identite.service");
const utilisateur_module_1 = require("../utilisateur/utilisateur.module");
let VerificationIdentiteModule = class VerificationIdentiteModule {
};
exports.VerificationIdentiteModule = VerificationIdentiteModule;
exports.VerificationIdentiteModule = VerificationIdentiteModule = __decorate([
    (0, common_1.Module)({
        imports: [utilisateur_module_1.UtilisateurModule],
        controllers: [verification_identite_controller_1.VerificationIdentiteController],
        providers: [verification_identite_service_1.VerificationIdentiteService]
    })
], VerificationIdentiteModule);
//# sourceMappingURL=verification-identite.module.js.map