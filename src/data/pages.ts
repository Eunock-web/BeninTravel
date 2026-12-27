import { destinations } from "./destinations";
import type { Destination } from "./destinations";
import { estDetaille, sejours } from "./sejours";
import type { SejourDetaille } from "./sejours";

/** À changer avec le nom de domaine. */
export const URL_SITE = "https://benin-travel-tau.vercel.app";

/** Ce que Google et les réseaux sociaux affichent d'une page. */
export type InfosPage = {
    /** Titre de l'onglet, complété par le nom du site. */
    titre?: string;
    description?: string;
    /** Adresse publique. Sans elle, la page n'est pas proposée aux moteurs de recherche. */
    chemin?: string;
};

export const titreComplet = (titre?: string) => (titre ? `${titre} | BeninTravel` : "BeninTravel, le guide du Bénin");

export const pages = {
    accueil: {
        chemin: "/",
        description:
            "Où aller au Bénin, quand partir et comment se préparer : le guide de la diaspora et des voyageurs, avec des séjours en petit groupe et un guide local.",
    },
    sejours: {
        chemin: "/sejours",
        titre: "Séjours",
        description:
            "Séjours au Bénin en petit groupe avec un guide local : mémoire, nature, spiritualité, cuisine, artisanat et détente. Prix annoncé dès le départ.",
    },
    preparer: {
        chemin: "/preparer",
        titre: "Préparer son voyage",
        description:
            "Préparer son voyage au Bénin : visa, santé, sécurité, budget, transports, saisons et fêtes. L’essentiel à régler avant le départ.",
    },
    aPropos: {
        chemin: "/a-propos",
        titre: "À propos",
        description:
            "BeninTravel aide la diaspora béninoise à renouer avec le pays et les voyageurs à le découvrir. Notre équipe, le choix de nos guides et nos contacts.",
    },
    reservation: { titre: "Réserver votre séjour" },
    introuvable: { titre: "Page introuvable" },
} satisfies Record<string, InfosPage>;

export const infosDestination = ({ id, nom, accroche }: Destination): InfosPage => ({
    chemin: `/destinations/${id}`,
    titre: nom,
    description: `${nom}, au Bénin : ${accroche[0].toLowerCase()}${accroche.slice(1)} Histoire, lieux à voir, conseils et séjours.`,
});

export const infosSejour = ({ id, titre, fiche }: SejourDetaille): InfosPage => ({
    chemin: `/sejours/${id}`,
    titre,
    description: fiche.resume[0],
});

/** Pages proposées aux moteurs de recherche. */
export const pagesPubliques: InfosPage[] = [
    pages.accueil,
    pages.sejours,
    pages.preparer,
    pages.aPropos,
    ...destinations.map(infosDestination),
    ...sejours.filter(estDetaille).map(infosSejour),
];
