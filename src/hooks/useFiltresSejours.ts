import { useMemo, useState } from "react";
import type { EnvieId } from "../data/envies";
import { envies } from "../data/envies";
import type { RegionId } from "../data/regions";
import { regions } from "../data/regions";
import type { Sejour } from "../data/sejours";

export type ListeId = "budget" | "duree" | "mois" | "voyageurs";
export type Tri = "choix" | "prix" | "duree" | "note";

type Option = { valeur: string; texte: string };

/** Listes déroulantes du panneau de filtres. La première option correspond à « pas de filtre ». */
export const listes: { id: ListeId; titre: string; options: Option[] }[] = [
    {
        id: "budget",
        titre: "Budget par personne",
        options: [
            { valeur: "", texte: "Tous les budgets" },
            { valeur: "150000", texte: "Jusqu’à 150\u00a0000\u00a0FCFA" },
            { valeur: "300000", texte: "Jusqu’à 300\u00a0000\u00a0FCFA" },
        ],
    },
    {
        id: "duree",
        titre: "Durée",
        options: [
            { valeur: "", texte: "Toutes les durées" },
            { valeur: "courte", texte: "1 à 3\u00a0jours" },
            { valeur: "longue", texte: "4\u00a0jours et plus" },
        ],
    },
    {
        id: "mois",
        titre: "Date de départ",
        options: [
            { valeur: "", texte: "Toutes les dates" },
            { valeur: "2027-03", texte: "Mars 2027" },
            { valeur: "2027-04", texte: "Avril 2027" },
        ],
    },
    {
        id: "voyageurs",
        titre: "Voyageurs",
        options: [
            { valeur: "", texte: "Peu importe" },
            { valeur: "1", texte: "1 voyageur" },
            { valeur: "2", texte: "2\u00a0voyageurs" },
            { valeur: "3", texte: "3\u00a0voyageurs" },
            { valeur: "4", texte: "4\u00a0voyageurs" },
        ],
    },
];

type Filtres = Record<ListeId, string> & { regions: RegionId[]; envies: EnvieId[] };

const aucunFiltre: Filtres = { regions: [], envies: [], budget: "", duree: "", mois: "", voyageurs: "" };

const basculer = <T,>(liste: T[], element: T) =>
    liste.includes(element) ? liste.filter((e) => e !== element) : [...liste, element];

/** Une information pas encore fournie écarte le séjour dès qu'on filtre dessus, sauf le nombre de voyageurs. */
const correspond = (sejour: Sejour, filtres: Filtres) => {
    const { prix, jours, departs = [], voyageursMax } = sejour;
    return (
        (filtres.regions.length === 0 || filtres.regions.some((r) => sejour.regions.includes(r))) &&
        (filtres.envies.length === 0 || filtres.envies.some((e) => sejour.envies.includes(e))) &&
        (!filtres.budget || (prix !== undefined && prix <= Number(filtres.budget))) &&
        (!filtres.duree || (jours !== undefined && (filtres.duree === "courte" ? jours <= 3 : jours > 3))) &&
        (!filtres.mois || departs.some((date) => date.startsWith(filtres.mois))) &&
        (!filtres.voyageurs || voyageursMax === undefined || voyageursMax >= Number(filtres.voyageurs))
    );
};

/** Valeur de tri croissante. Les séjours sans l'information passent en dernier. */
const cleDeTri: Record<Tri, (sejour: Sejour) => number> = {
    choix: () => 0,
    prix: ({ prix }) => prix ?? Infinity,
    duree: ({ jours }) => jours ?? Infinity,
    note: ({ note }) => (note ? -note.valeur : Infinity),
};

const comparer = (a: number, b: number) => (a === b ? 0 : a - b);

export function useFiltresSejours(sejours: Sejour[], envieInitiale?: EnvieId) {
    const [filtres, setFiltres] = useState<Filtres>({
        ...aucunFiltre,
        envies: envieInitiale ? [envieInitiale] : [],
    });
    const [tri, setTri] = useState<Tri>("choix");

    const resultats = useMemo(
        () =>
            sejours
                .filter((sejour) => correspond(sejour, filtres))
                .sort((a, b) => comparer(cleDeTri[tri](a), cleDeTri[tri](b))),
        [sejours, filtres, tri],
    );

    const basculerRegion = (id: RegionId) => setFiltres((f) => ({ ...f, regions: basculer(f.regions, id) }));
    const basculerEnvie = (id: EnvieId) => setFiltres((f) => ({ ...f, envies: basculer(f.envies, id) }));
    const choisir = (id: ListeId, valeur: string) => setFiltres((f) => ({ ...f, [id]: valeur }));
    const effacer = () => setFiltres(aucunFiltre);

    const actifs = [
        ...regions
            .filter(({ id }) => filtres.regions.includes(id))
            .map(({ id, nom }) => ({ texte: nom, retirer: () => basculerRegion(id) })),
        ...envies
            .filter(({ id }) => filtres.envies.includes(id))
            .map(({ id, nom }) => ({ texte: nom, retirer: () => basculerEnvie(id) })),
        ...listes.flatMap(({ id, options }) => {
            const option = options.find(({ valeur }) => valeur && valeur === filtres[id]);
            return option ? [{ texte: option.texte, retirer: () => choisir(id, "") }] : [];
        }),
    ];

    return { filtres, tri, setTri, resultats, actifs, basculerRegion, basculerEnvie, choisir, effacer };
}

export type FiltresSejours = ReturnType<typeof useFiltresSejours>;
