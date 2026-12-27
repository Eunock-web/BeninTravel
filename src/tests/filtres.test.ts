import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { EnvieId } from "../data/envies";
import type { Sejour } from "../data/sejours";
import { useFiltresSejours } from "../hooks/useFiltresSejours";

const base = { titre: "", lieux: "", photo: "" };
const sejours: Sejour[] = [
    { ...base, id: "a-completer", regions: ["sud"], envies: ["memoire"] },
    { ...base, id: "cher", regions: ["nord"], envies: ["nature"], prix: 280000, jours: 5, note: { valeur: 4.2, avis: 3 } },
    {
        ...base,
        id: "abordable",
        regions: ["sud", "centre"],
        envies: ["memoire", "nature"],
        prix: 100000,
        jours: 2,
        note: { valeur: 4.9, avis: 8 },
        departs: ["2027-03-15"],
        voyageursMax: 2,
    },
];

const ouvrir = (envie?: EnvieId) => {
    const { result } = renderHook(() => useFiltresSejours(sejours, envie));
    return { recherche: result, ids: () => result.current.resultats.map(({ id }) => id) };
};

describe("filtres du catalogue", () => {
    it("montre tous les séjours au départ", () => {
        expect(ouvrir().ids()).toEqual(["a-completer", "cher", "abordable"]);
    });

    it("part de l'envie choisie sur l'accueil", () => {
        expect(ouvrir("nature").ids()).toEqual(["cher", "abordable"]);
    });

    it("combine région et envie, puis efface tout", () => {
        const { recherche, ids } = ouvrir();
        act(() => recherche.current.basculerRegion("sud"));
        act(() => recherche.current.basculerEnvie("nature"));
        expect(ids()).toEqual(["abordable"]);
        expect(recherche.current.actifs).toHaveLength(2);
        act(() => recherche.current.effacer());
        expect(ids()).toHaveLength(3);
    });

    it("écarte les séjours sans prix quand on filtre par budget", () => {
        const { recherche, ids } = ouvrir();
        act(() => recherche.current.choisir("budget", "300000"));
        expect(ids()).toEqual(["cher", "abordable"]);
        act(() => recherche.current.choisir("budget", "150000"));
        expect(ids()).toEqual(["abordable"]);
    });

    it("filtre par durée, par mois et par nombre de voyageurs", () => {
        const { recherche, ids } = ouvrir();
        act(() => recherche.current.choisir("duree", "longue"));
        expect(ids()).toEqual(["cher"]);
        act(() => recherche.current.effacer());
        act(() => recherche.current.choisir("mois", "2027-03"));
        expect(ids()).toEqual(["abordable"]);
        act(() => recherche.current.effacer());
        act(() => recherche.current.choisir("voyageurs", "3"));
        expect(ids()).toEqual(["a-completer", "cher"]);
    });

    it.each(["prix", "duree", "note"] as const)("trie par %s, les séjours à compléter en dernier", (tri) => {
        const { recherche, ids } = ouvrir();
        act(() => recherche.current.setTri(tri));
        expect(ids()).toEqual(["abordable", "cher", "a-completer"]);
    });
});
