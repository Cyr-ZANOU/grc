import { StatutMiseEnConformite } from '../common/enums/statut-mise-en-conformite.enum';
export declare class EtapeMiseEnConformite {
    id: string;
    description: string;
    dateCible: Date;
    dateRealisation: Date;
    ordre: number;
    preuve: string;
    statut: StatutMiseEnConformite;
}
