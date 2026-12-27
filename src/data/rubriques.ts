import { Bus, Calendar, HeartPulse, ShieldCheck, Stamp, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Rubrique = {
    /** Sert aussi d'ancre : /preparer#visa */
    id: string;
    nom: string;
    resume: string;
    Icone: LucideIcon;
};

/** Rubriques du guide « Préparer son voyage ». */
export const rubriques: Rubrique[] = [
    { id: "visa", nom: "Visa", resume: "Les démarches selon votre passeport", Icone: Stamp },
    { id: "sante", nom: "Santé", resume: "Vaccins, eau et pharmacie", Icone: HeartPulse },
    { id: "securite", nom: "Sécurité", resume: "Les avis officiels, région par région", Icone: ShieldCheck },
    { id: "budget", nom: "Budget", resume: "Ce que coûte une journée sur place", Icone: Wallet },
    { id: "transports", nom: "Transports", resume: "Bus, taxis, motos et location", Icone: Bus },
    { id: "calendrier", nom: "Calendrier", resume: "Saisons, fêtes et jours fériés", Icone: Calendar },
];
