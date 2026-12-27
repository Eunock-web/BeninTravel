import type { SejourDetaille } from "../data/sejours";

export type ChoixReservation = { depart: string; voyageurs: number };

export type Coordonnees = {
    /** Un nom par voyageur. */
    noms: string[];
    email: string;
    telephone: string;
};

const VOYAGEURS_PAR_DEFAUT = 2;

/** Lit la date et le nombre de voyageurs dans l'adresse, en écartant les valeurs impossibles. */
export const lireChoix = (parametres: URLSearchParams, sejour: SejourDetaille): ChoixReservation => {
    const depart = parametres.get("depart");
    const voyageurs = Number(parametres.get("voyageurs"));
    const nombreValide = Number.isInteger(voyageurs) && voyageurs >= 1 && voyageurs <= sejour.voyageursMax;

    return {
        depart: depart && sejour.departs.includes(depart) ? depart : sejour.departs[0],
        voyageurs: nombreValide ? voyageurs : Math.min(VOYAGEURS_PAR_DEFAUT, sejour.voyageursMax),
    };
};

const parametresDe = ({ depart, voyageurs }: ChoixReservation) =>
    new URLSearchParams({ depart, voyageurs: String(voyageurs) });

export const lienReservation = (id: string, choix: ChoixReservation) => `/reservation/${id}?${parametresDe(choix)}`;

export const lienFiche = (id: string, choix: ChoixReservation) => `/sejours/${id}?${parametresDe(choix)}`;
