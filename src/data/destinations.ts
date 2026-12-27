import type { RegionId } from "./regions";
import type { CarteDestinationProps } from "../components/Commun/CarteDestination";

export type Destination = {
    /** Sert d'adresse : /destinations/ouidah */
    id: string;
    nom: string;
    region: RegionId;
    accroche: string;
    photo: string;
    histoire: { titre: string; paragraphes: string[] };
    reperes: { region: string; acces: string; duree: string; periode: string };
    lieux: { nom: string; photo: string; paragraphes: string[] }[];
    respect: { titre: string; texte: string }[];
    /** Identifiants des séjours liés, voir sejours.ts */
    sejours: string[];
    proches: CarteDestinationProps[];
};

export const destinations: Destination[] = [
    {
        id: "ouidah",
        nom: "Ouidah",
        region: "sud",
        accroche: "Une ville côtière où l’on vient marcher, écouter et se souvenir.",
        photo: "Porte du Non-Retour et plage de Ouidah, fin de journée",
        histoire: {
            titre: "Une histoire qui se parcourt à pied",
            paragraphes: [
                "De la moitié du XVIIe siècle au milieu du XIXe, Ouidah fut l’un des grands ports de la traite sur la côte ouest-africaine. Des femmes, des hommes et des enfants y ont été vendus, puis embarqués de force vers les Amériques.",
                "La ville porte cette histoire sans détour. Des monuments, des lieux de recueillement et la parole des guides la transmettent aux familles de passage, dont beaucoup viennent chercher une part de leur propre récit.",
                "Ouidah est aussi un lieu vivant du culte vodun. Chaque année en janvier, les Vodun Days y rassemblent des communautés venues de tout le pays et de la diaspora.",
            ],
        },
        reperes: {
            region: "Sud, sur le littoral",
            acces: "À une quarantaine de kilomètres de Cotonou",
            duree: "Une journée complète",
            periode: "De décembre à mars, en saison sèche",
        },
        lieux: [
            {
                nom: "La Route des esclaves",
                photo: "Route des esclaves, statues le long du chemin",
                paragraphes: [
                    "Le chemin mène de l’ancienne place des enchères jusqu’à la plage, sur environ quatre kilomètres. Il suit les étapes imposées aux captifs avant l’embarquement.",
                    "Prévoyez du temps et de l’eau. Un guide aide à comprendre chaque arrêt.",
                ],
            },
            {
                nom: "La Porte du Non-Retour",
                photo: "détail des bas-reliefs, Porte du Non-Retour",
                paragraphes: [
                    "Cette arche dressée face à l’océan date de 1995. Elle marque la fin du chemin et rend hommage aux personnes déportées.",
                    "On s’y tient en silence, seul ou en famille.",
                ],
            },
            {
                nom: "Le Temple des Pythons",
                photo: "entrée du Temple des Pythons, avec l’accord des gardiens",
                paragraphes: [
                    "Ce lieu de culte vodun fait face à la basilique de l’Immaculée-Conception. Les pythons y sont vénérés et protégés.",
                    "La visite se fait avec les gardiens, qui expliquent ce qui peut être vu et photographié.",
                ],
            },
        ],
        respect: [
            {
                titre: "Demandez avant de photographier.",
                texte: "Une personne, une cérémonie ou un autel ne se photographient qu’avec un accord.",
            },
            {
                titre: "Gardez le silence sur les lieux de mémoire.",
                texte: "Évitez les poses et les mises en scène devant les monuments.",
            },
            {
                titre: "Suivez les gardiens et les guides.",
                texte: "Certains espaces sont réservés aux initiés. Un refus ne se discute pas.",
            },
            {
                titre: "Prenez soin de vous.",
                texte: "La visite peut être éprouvante. Faites des pauses, surtout avec des enfants.",
            },
        ],
        sejours: ["ouidah", "ouidah-abomey", "cote"],
        proches: [
            {
                nom: "Ganvié",
                region: "Région sud",
                texte: "Une cité sur pilotis, au milieu du lac Nokoué.",
                photo: "pirogues à Ganvié, matin",
                vers: "/#carte",
            },
            {
                nom: "Grand-Popo",
                region: "Région sud",
                texte: "Une longue plage entre l’océan et le fleuve Mono.",
                photo: "pêcheurs à Grand-Popo, matin",
                vers: "/#carte",
            },
            {
                nom: "Porto-Novo",
                region: "Région sud",
                texte: "La capitale, ses musées et ses façades colorées.",
                photo: "façade afro-brésilienne, Porto-Novo",
                vers: "/#carte",
            },
        ],
    },
];
