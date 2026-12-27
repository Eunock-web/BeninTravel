import type { NomForme } from "../components/Commun/Forme";

export type EnvieId = "memoire" | "nature" | "spiritualite" | "cuisine" | "artisanat" | "detente";

export type Envie = {
    id: EnvieId;
    nom: string;
    texte: string;
    forme: NomForme;
};

export const envies: Envie[] = [
    { id: "memoire", nom: "Mémoire", texte: "Ouidah, Abomey, Porto-Novo", forme: "vague" },
    { id: "nature", nom: "Nature", texte: "Lacs, collines et savane", forme: "elephant" },
    { id: "spiritualite", nom: "Spiritualité", texte: "Forêts, temples et cérémonies", forme: "arbre" },
    { id: "cuisine", nom: "Cuisine", texte: "Marchés, maquis et tables familiales", forme: "marmite" },
    { id: "artisanat", nom: "Artisanat", texte: "Tentures, poterie et tissage", forme: "ciseaux" },
    { id: "detente", nom: "Détente", texte: "Plages et lagunes du littoral", forme: "palmier" },
];
