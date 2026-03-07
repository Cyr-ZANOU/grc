"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerificationIdentiteService = void 0;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const utilisateur_service_1 = require("../utilisateur/utilisateur.service");
let VerificationIdentiteService = class VerificationIdentiteService {
    utilisateurService;
    data = [];
    constructor(utilisateurService) {
        this.utilisateurService = utilisateurService;
        this.loadData();
    }
    loadData() {
        const filePath = path.join(process.cwd(), 'npi_benin.json');
        try {
            const fileData = fs.readFileSync(filePath, 'utf8');
            this.data = JSON.parse(fileData);
        }
        catch (error) {
            console.error("Erreur de lecture du fichier d'identités NPI :", error);
            this.data = [];
        }
    }
    async verifyConnection(identifier, motDePasse) {
        const user = this.data.find((u) => (u.NPI === identifier || u.Email === identifier) && u.MotDePasse === motDePasse);
        if (!user) {
            throw new common_1.UnauthorizedException("Identifiant ou mot de passe incorrect.");
        }
        const systemUser = await this.utilisateurService.findByEmailOrNpi(identifier);
        if (!systemUser) {
            throw new common_1.UnauthorizedException("Bien que vos informations NPI soient correctes, vous n'êtes pas encore enregistré dans le système GRC. Veuillez contacter un administrateur.");
        }
        const { MotDePasse, ...safeUser } = user;
        return {
            success: true,
            message: "Vérification réussie.",
            data: {
                ...safeUser,
                systemId: systemUser.id
            }
        };
    }
    lookupIdentity(identifier) {
        const user = this.data.find((u) => u.NPI === identifier || u.Email === identifier);
        if (!user) {
            throw new common_1.NotFoundException(`Aucune identité trouvée pour l'identifiant: ${identifier}`);
        }
        return {
            Nom: user.Nom,
            Prenoms: user.Prenoms
        };
    }
};
exports.VerificationIdentiteService = VerificationIdentiteService;
exports.VerificationIdentiteService = VerificationIdentiteService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [utilisateur_service_1.UtilisateurService])
], VerificationIdentiteService);
//# sourceMappingURL=verification-identite.service.js.map