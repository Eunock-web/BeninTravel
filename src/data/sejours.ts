import type { EnvieId } from "./envies";
import { ficheKoutammakou } from "./fiches";
import type { Fiche } from "./fiches";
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
    /** Dates de départ, au format AAAA-MM-JJ. */
    departs?: string[];
    voyageursMax?: number;
    fiche?: Fiche;
};

/** Séjour dont toutes les informations sont connues : il a sa page et peut être réservé. */
export type SejourDetaille = Required<Sejour>;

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
        departs: ["2027-03-15"],
        voyageursMax: 4,
        fiche: ficheKoutammakou,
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
    {
        id: "ouidah-abomey",
        titre: "Séjour à Ouidah et Abomey",
        lieux: "Ouidah et Abomey",
        regions: ["sud", "centre"],
        envies: ["memoire", "artisanat"],
        photo: "palais royaux d’Abomey",
    },
    {
        id: "cote",
        titre: "Séjour sur la côte",
        lieux: "Ouidah et Grand-Popo",
        regions: ["sud"],
        envies: ["detente", "cuisine"],
        photo: "plage de Grand-Popo, matin",
    },
    {
        id: "ganvie",
        titre: "Séjour à Ganvié",
        lieux: "Ganvié",
        regions: ["sud"],
        envies: ["nature"],
        photo: "pirogues à Ganvié, matin",
    },
];

export const trouverSejours = (ids: string[]) =>
    ids.flatMap((id) => sejours.find((sejour) => sejour.id === id) ?? []);

export const estDetaille = (sejour: Sejour): sejour is SejourDetaille => {
    const { prix, jours, note, departs, voyageursMax, fiche } = sejour;
    return [prix, jours, note, departs?.[0], voyageursMax, fiche].every((valeur) => valeur !== undefined);
};

export const trouverSejourDetaille = (id?: string) => sejours.filter(estDetaille).find((sejour) => sejour.id === id);
