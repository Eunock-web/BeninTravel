import { useEffect } from "react";
import { titreComplet, URL_SITE } from "../data/pages";
import type { InfosPage } from "../data/pages";

const ecrire = (balise: string, attribut: string, valeur: string) =>
    document.querySelector(balise)?.setAttribute(attribut, valeur);

/** Met à jour les informations de la page quand on navigue sans recharger le site. */
export function useInfosPage({ titre, description = "", chemin }: InfosPage) {
    useEffect(() => {
        document.title = titreComplet(titre);
        ecrire('meta[name="description"]', "content", description);
        ecrire('meta[name="robots"]', "content", chemin ? "index, follow" : "noindex");
        if (chemin) ecrire('link[rel="canonical"]', "href", URL_SITE + chemin);
    }, [titre, description, chemin]);
}
