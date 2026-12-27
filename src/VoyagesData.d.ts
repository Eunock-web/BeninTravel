export type Voyage = {
    IdVoyage: number;
    Nom: string;
    Description: string;
    Avis: string;
    Prix: number;
    NombresDeVoyageurs: number;
    Destinations: string;
    DateDeDepart: string;
    GaleriesDImages: string[];
    Inclusions?: string;
};

declare const voyagesData: Voyage[];
export default voyagesData;
