export declare class Organisation {
    id: string;
    nom: string;
    parent: Organisation;
    children: Organisation[];
    dateCreation: Date;
}
