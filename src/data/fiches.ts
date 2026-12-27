/** Contenu détaillé d'un séjour. Un champ facultatif absent s'affiche « À fournir ». */
export type Fiche = {
    /** Descriptions des photos, la première est la plus grande. */
    galerie: string[];
    resume: string[];
    /** Un élément par jour. */
    programme: { lieux: string; details?: string }[];
    inclus: string[];
    nonInclus?: string[];
    /** Lieux à montrer sur la carte, voir regions.ts pour les numéros. */
    etapes: { numero: number; nom: string; texte: string }[];
    pratique: { rendezVous?: string; niveau?: string; hebergement?: string; sante?: string };
    annulation?: string;
    /** Le texte entre crochets s'affiche comme une information à fournir. */
    questions: { question: string; reponse: string }[];
};

export const ficheKoutammakou: Fiche = {
    galerie: [
        "sentier et Tata Somba au Koutammakou, matin",
        "guide local et marcheurs",
        "repas chez l’habitant",
    ],
    resume: [
        "Trois jours au Koutammakou, le pays des Batammariba. Ce paysage de collines et de champs est connu pour ses Tata Somba, des maisons de terre à étage construites par leurs habitants.",
        "Vous marchez avec un guide local et dormez chez l’habitant. Le groupe ne dépasse pas quatre voyageurs.",
    ],
    programme: [
        { lieux: "Natitingou et Koutammakou" },
        { lieux: "Koutammakou" },
        { lieux: "Koutammakou et Natitingou" },
    ],
    inclus: ["Guide local", "Nuit chez l’habitant", "3 repas par jour", "Droits d’entrée"],
    etapes: [
        { numero: 10, nom: "Natitingou", texte: "La ville au pied des monts de l’Atacora." },
        { numero: 11, nom: "Koutammakou", texte: "Le pays des Batammariba, à la frontière du Togo." },
    ],
    pratique: { hebergement: "Chez l’habitant" },
    questions: [
        { question: "Combien serons-nous\u00a0?", reponse: "Quatre voyageurs au maximum, avec un guide local." },
        { question: "Les repas sont-ils compris\u00a0?", reponse: "Oui, trois repas par jour sont inclus dans le prix." },
        { question: "Où dort-on\u00a0?", reponse: "Chez l’habitant. Le détail du confort est [à fournir]." },
        {
            question: "Quels frais s’ajoutent au prix\u00a0?",
            reponse: "Les taxes et frais, soit 5 %. Le total s’affiche avant le paiement.",
        },
        { question: "Peut-on venir avec des enfants\u00a0?", reponse: "Âge minimum et conditions [à fournir]." },
    ],
};
