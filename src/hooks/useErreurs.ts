import { useState } from "react";

/** Message d'erreur par identifiant de champ. */
export type Erreurs = Record<string, string>;

export function useErreurs() {
    const [erreurs, setErreurs] = useState<Erreurs>({});

    /** Affiche les erreurs trouvées et va au premier champ à corriger. Renvoie true s'il n'y en a aucune. */
    const valider = (trouvees: Erreurs) => {
        setErreurs(trouvees);
        const premier = Object.keys(trouvees)[0];
        if (premier) document.getElementById(premier)?.focus();
        return !premier;
    };

    const effacer = (id: string) => setErreurs((actuelles) => ({ ...actuelles, [id]: "" }));

    return { erreurs, valider, effacer };
}
