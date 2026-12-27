export const mois = ["Janv.", "Févr.", "Mars", "Avril", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."];

export type Climat = "sec" | "pluies";

export type Periode = {
    /** Mois de début et de fin, de 1 à 12, inclus. */
    debut: number;
    fin: number;
    climat: Climat;
    nom: string;
};

export const saisons: { zone: "Sud" | "Nord"; periodes: Periode[] }[] = [
    {
        zone: "Sud",
        periodes: [
            { debut: 1, fin: 3, climat: "sec", nom: "Saison sèche" },
            { debut: 4, fin: 7, climat: "pluies", nom: "Grande saison des pluies" },
            { debut: 8, fin: 8, climat: "sec", nom: "Sec" },
            { debut: 9, fin: 11, climat: "pluies", nom: "Petites pluies" },
            { debut: 12, fin: 12, climat: "sec", nom: "Sec" },
        ],
    },
    {
        zone: "Nord",
        periodes: [
            { debut: 1, fin: 4, climat: "sec", nom: "Saison sèche" },
            { debut: 5, fin: 10, climat: "pluies", nom: "Saison des pluies" },
            { debut: 11, fin: 12, climat: "sec", nom: "Saison sèche" },
        ],
    },
];

export const fetes = [
    { mois: "Janvier", texte: "Vodun Days, Ouidah" },
    { mois: "Mai", texte: "Nonvitcha, Grand-Popo, à la Pentecôte" },
    { mois: "Août", texte: "Fête nationale le 1er, fête de l’igname à Savalou le 15" },
];
