import type { EnvieId } from "./envies";
import type { RegionId } from "./regions";

/** Un champ facultatif absent s'affiche « À fournir » sur le site. */
export type Sejour = {
    id: string;
    titre: string;
    lieux: string;
    regions: RegionId[];
    envies: EnvieId[];
    photo: string;
    /** Prix par personne, en FCFA. */
    prix?: number;
    jours?: number;
    note?: { valeur: number; avis: number };
};

export const sejours: Sejour[] = [
    {
        id: "koutammakou",
        titre: "Randonnée mystique Koutammakou",
        lieux: "Koutammakou et Natitingou",
        regions: ["nord"],
        envies: ["nature", "spiritualite"],
        photo: "sentier et Tata Somba, Koutammakou",
        prix: 280000,
        jours: 3,
        note: { valeur: 4.9, avis: 55 },
    },
    {
        id: "ouidah",
        titre: "Séjour à Ouidah",
        lieux: "Ouidah",
        regions: ["sud"],
        envies: ["memoire", "spiritualite"],
        photo: "Route des esclaves, Ouidah",
    },
    {
        id: "abomey",
        titre: "Séjour à Abomey",
        lieux: "Abomey",
        regions: ["centre"],
        envies: ["memoire", "artisanat"],
        photo: "atelier de tentures, Abomey",
    },
];

export const trouverSejours = (ids: string[]) =>
    ids.flatMap((id) => sejours.find((sejour) => sejour.id === id) ?? []);
