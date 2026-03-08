import { StatutMiseEnConformite } from '../common/enums/statut-mise-en-conformite.enum';
export declare class MiseEnConformite {
    id: string;
    description: string;
    dateCible: Date;
    dateRealisation: Date;
    statut: StatutMiseEnConformite;
}
