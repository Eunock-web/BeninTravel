import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** À chaque navigation, va à l'ancre demandée ou remonte en haut de page. */
function GestionDefilement() {
    const { key, hash } = useLocation();
    const navigation = useNavigationType();

    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
        // Retour arrière : le navigateur restaure lui-même la position.
        else if (navigation !== "POP") window.scrollTo(0, 0);
    }, [key, hash, navigation]);

    return null;
}

export default GestionDefilement;
