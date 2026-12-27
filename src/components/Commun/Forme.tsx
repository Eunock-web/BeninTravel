import type { ReactNode } from "react";

export type NomForme =
    | "pirogue"
    | "pirogue-claire"
    | "collines"
    | "tata-somba"
    | "vague"
    | "elephant"
    | "arbre"
    | "marmite"
    | "ciseaux"
    | "palmier";

/** Formes découpées de la maquette, inspirées des tentures d'Abomey (repère 64 × 64). */
const dessins: Record<NomForme, ReactNode> = {
    "pirogue": (
        <>
            <path fill="#F4B73B" d="M46 6 L49 7 L41 44 L38 43Z" />
            <path fill="#B8432B" d="M29 38 L30 22 L39 22 L41 38Z" />
            <circle fill="#16302B" cx="34.5" cy="15.5" r="5" />
            <path fill="#0B5D51" d="M2 34 C14 41 50 41 62 31 C58 48 47 53 32 53 C17 53 7 48 2 34Z" />
        </>
    ),
    "pirogue-claire": (
        <>
            <path fill="#F4B73B" d="M46 6 L49 7 L41 44 L38 43Z" />
            <path fill="#DDEDE8" d="M29 38 L30 22 L39 22 L41 38Z" />
            <circle fill="#DDEDE8" cx="34.5" cy="15.5" r="5" />
            <path fill="#FFFFFF" d="M2 34 C14 41 50 41 62 31 C58 48 47 53 32 53 C17 53 7 48 2 34Z" />
        </>
    ),
    "collines": (
        <>
            <circle fill="#F4B73B" cx="44" cy="14" r="8" />
            <path fill="#B8432B" d="M2 56 L17 24 C20 18 26 19 28 25 L41 56Z" />
            <path fill="#0B5D51" d="M23 56 L41 32 C44 28 49 29 51 33 L62 56Z" />
        </>
    ),
    "tata-somba": (
        <>
            <path fill="#B8432B" d="M22 36 H42 V58 H22Z M7 28 H25 V58 H7Z M39 28 H57 V58 H39Z" />
            <path fill="#F4B73B" d="M3 30 L16 8 L29 30Z M35 30 L48 8 L61 30Z" />
            <path fill="#16302B" d="M27 58 V48 a5 5 0 0 1 10 0 V58Z M13 36 h5 v6 h-5Z M46 36 h5 v6 h-5Z" />
        </>
    ),
    "vague": (
        <>
            <path fill="#0B5D51" d="M2 38 C5 20 19 10 31 17 C38 21 38 31 30 32 C36 38 50 35 62 26 V46 H2Z" />
            <path fill="#F4B73B" d="M2 48 C12 42 21 54 32 48 C43 42 52 54 62 48 V58 H2Z" />
        </>
    ),
    "elephant": (
        <>
            <path fill="#0B5D51" d="M6 31 C6 18 19 13 32 16 C37 9 50 9 54 18 C58 26 57 36 57 45 C57 49 60 48 60 44 L64 45 C64 55 52 56 51 46 L50 36 C47 38 45 39 43 39 V56 H34 V43 C30 44 26 44 22 42 V56 H13 V41 C9 38 6 35 6 31Z" />
            <path fill="#B8432B" d="M33 20 C42 17 46 26 42 35 C35 35 31 28 33 20Z" />
            <path fill="#F4B73B" d="M47 35 L50 35 C50 40 47 43 43 43 C46 41 47 38 47 35Z" />
            <circle fill="#FFFFFF" cx="49" cy="22" r="1.8" />
        </>
    ),
    "arbre": (
        <>
            <path fill="#B8432B" d="M27 34 H37 C36 46 39 54 46 60 H18 C25 54 28 46 27 34Z" />
            <path fill="#0B5D51" d="M31 5 C41 1 55 9 54 20 C64 27 58 41 46 39 C39 45 28 45 21 40 C8 43 0 30 8 21 C6 9 20 1 31 5Z" />
            <circle fill="#F4B73B" cx="22" cy="20" r="3.6" />
            <circle fill="#F4B73B" cx="40" cy="16" r="3.6" />
            <circle fill="#F4B73B" cx="33" cy="30" r="3.6" />
        </>
    ),
    "marmite": (
        <>
            <path fill="#F4B73B" d="M21 21 C23 12 41 12 43 21Z" />
            <path fill="#16302B" d="M5 21 H59 V28 H5Z" />
            <path fill="#B8432B" d="M9 30 H55 C55 46 46 54 32 54 C18 54 9 46 9 30Z" />
            <path fill="#16302B" d="M18 50 L25 54 L19 62 H13Z M46 50 L39 54 L45 62 H51Z" />
        </>
    ),
    "ciseaux": (
        <>
            <path fill="#0B5D51" d="M49 3 L38 36 L25 48 L20 43 L31 32Z" />
            <path fill="#B8432B" d="M15 3 L26 36 L39 48 L44 43 L33 32Z" />
            <path fill="#0B5D51" fillRule="evenodd" d="M17 40 a10 10 0 1 0 .01 0Z M17 46 a4 4 0 1 1 -.01 0Z" />
            <path fill="#B8432B" fillRule="evenodd" d="M47 40 a10 10 0 1 0 .01 0Z M47 46 a4 4 0 1 1 -.01 0Z" />
            <circle fill="#F4B73B" cx="32" cy="38" r="2.6" />
        </>
    ),
    "palmier": (
        <>
            <path fill="#B8432B" d="M27 60 C31 46 31 34 29 22 L34 21 C38 34 38 48 36 60Z" />
            <path fill="#0B5D51" d="M31 23 C24 10 10 11 3 23 C13 19 22 21 31 23Z M31 23 C40 10 54 12 61 24 C51 20 41 21 31 23Z M31 23 C20 22 10 29 9 43 C16 33 24 27 31 23Z M31 23 C43 22 53 30 54 43 C47 33 39 27 31 23Z M31 23 C25 13 29 5 39 2 C37 10 36 17 31 23Z" />
            <circle fill="#F4B73B" cx="29" cy="27" r="3.4" />
            <circle fill="#F4B73B" cx="36" cy="28" r="3.4" />
        </>
    ),
};

function Forme({ nom, taille }: { nom: NomForme; taille: number }) {
    return (
        <svg aria-hidden="true" width={taille} height={taille} viewBox="0 0 64 64" className="flex-none">
            {dessins[nom]}
        </svg>
    );
}

export default Forme;
