import type { NomForme } from "../components/Commun/Forme";

export type RegionId = "sud" | "centre" | "nord";

export type Lieu = {
    numero: number;
    nom: string;
    texte: string;
    /** Position du repère sur la carte (repère 323 × 645). */
    x: number;
    y: number;
    /** Page de la destination, si elle existe. */
    page?: string;
};

export type Region = {
    id: RegionId;
    nom: string;
    forme: NomForme;
    couleur: string;
    contour: string;
    etiquette: { x: number; y: number; ancrage: "middle" | "end" };
    lieux: Lieu[];
};

export const regions: Region[] = [
    {
        id: "sud",
        nom: "Sud",
        forme: "pirogue",
        couleur: "var(--color-laterite)",
        contour: "M97.7 614.5 L114.1 592.9 L96.7 558.6 L97.3 546.8 L206.8 546.8 L203.1 600.7Z",
        etiquette: { x: 77.4, y: 576.2, ancrage: "end" },
        lieux: [
            { numero: 1, nom: "Cotonou", texte: "La grande ville, ses marchés et l’aéroport international.", x: 172.1, y: 597.8 },
            { numero: 2, nom: "Ouidah", texte: "Une ville de mémoire face à l’Atlantique.", x: 141.2, y: 593.9, page: "/destinations/ouidah" },
            { numero: 3, nom: "Ganvié", texte: "Une cité sur pilotis, au milieu du lac Nokoué.", x: 160.5, y: 563.5 },
            { numero: 4, nom: "Porto-Novo", texte: "La capitale, ses musées et ses façades afro-brésiliennes.", x: 191.5, y: 571.3 },
            { numero: 5, nom: "Grand-Popo", texte: "Une longue plage entre l’océan et le fleuve Mono.", x: 110.3, y: 604.7 },
        ],
    },
    {
        id: "centre",
        nom: "Centre",
        forme: "collines",
        couleur: "var(--color-mais)",
        contour: "M97.6 541.0 L99.6 499.8 L98.6 411.6 L97.5 370.4 L203.5 370.4 L201.2 392.0 L205.0 450.8 L206.9 541.0Z",
        etiquette: { x: 151.8, y: 405.7, ancrage: "middle" },
        lieux: [
            { numero: 6, nom: "Abomey", texte: "Les palais royaux et l’art des tentures appliquées.", x: 132.5, y: 521.4 },
            { numero: 7, nom: "Dassa-Zoumé", texte: "Une ville entourée de collines de granit.", x: 157.6, y: 468.4 },
            { numero: 8, nom: "Savalou", texte: "La fête de l’igname, chaque année en août.", x: 128.6, y: 445.9 },
        ],
    },
    {
        id: "nord",
        nom: "Nord",
        forme: "tata-somba",
        couleur: "var(--color-lagune)",
        contour: "M97.3 364.6 L96.7 343.0 L71.6 294.0 L71.6 247.0 L44.5 228.3 L15.5 207.8 L29.0 149.0 L60.0 135.2 L80.3 102.9 L131.5 105.8 L170.2 56.8 L174.1 44.1 L214.7 11.8 L214.7 11.8 L259.2 60.8 L288.2 78.4 L276.6 105.8 L299.8 135.2 L311.4 184.2 L286.3 215.6 L288.2 249.9 L262.1 279.3 L241.8 333.2 L207.0 338.1 L204.1 364.6Z",
        etiquette: { x: 186.7, y: 171.5, ancrage: "middle" },
        lieux: [
            { numero: 9, nom: "Parakou", texte: "La grande ville du nord et son carrefour de routes.", x: 193.4, y: 309.7 },
            { numero: 10, nom: "Natitingou", texte: "La ville au pied des monts de l’Atacora.", x: 77.4, y: 213.6 },
            { numero: 11, nom: "Koutammakou", texte: "Le pays des Batammariba et de leurs maisons de terre.", x: 44.5, y: 205.8 },
        ],
    },
];
