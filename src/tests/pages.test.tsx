import { screen } from "@testing-library/react";
import { matchRoutes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { pagesPubliques, titreComplet } from "../data/pages";
import AppRoutes from "../routes";
import { afficher } from "./afficher";

const adresses = pagesPubliques.map(({ chemin }) => chemin!);

describe("pages publiques", () => {
    it.each(pagesPubliques)("$chemin s'affiche avec son titre", ({ chemin, titre }) => {
        afficher(chemin!);
        expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
        expect(document.title).toBe(titreComplet(titre));
    });

    it("ont chacune une description différente, de longueur correcte", () => {
        const descriptions = pagesPubliques.map(({ description }) => description ?? "");
        expect(new Set(descriptions).size).toBe(descriptions.length);
        for (const texte of descriptions) {
            expect(texte.length).toBeGreaterThan(70);
            expect(texte.length).toBeLessThanOrEqual(200);
        }
    });

    it.each(adresses)("%s n'a aucun lien interne mort", (adresse) => {
        const { container } = afficher(adresse);
        for (const lien of container.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')) {
            const chemin = lien.getAttribute("href")!.split(/[?#]/)[0];
            const route = matchRoutes(AppRoutes, chemin)?.at(-1)?.route.path;
            expect(route, chemin).not.toBe("*");
            if (/^\/(sejours|destinations)\/./.test(chemin)) expect(adresses).toContain(chemin);
        }
    });
});

describe("adresses inconnues", () => {
    it("affiche la page introuvable", () => {
        afficher("/nimporte-quoi");
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Page introuvable");
    });

    it.each(["/sejours/inconnu", "/reservation/inconnu"])("%s renvoie au catalogue", (adresse) => {
        afficher(adresse);
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Séjours");
    });
});
