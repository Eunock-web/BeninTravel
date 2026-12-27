import { useEffect } from "react";
import type { ReactNode } from "react";
import Entete from "./Entete";
import PiedDePage from "./PiedDePage";

type MiseEnPageProps = {
    /** Titre de l'onglet, complété par le nom du site. */
    titre?: string;
    /** Barre collée en bas de l'écran sur mobile. */
    barre?: ReactNode;
    children: ReactNode;
};

/** Structure commune aux pages : en-tête, contenu, pied de page. */
function MiseEnPage({ titre, barre, children }: MiseEnPageProps) {
    useEffect(() => {
        document.title = titre ? `${titre} | BeninTravel` : "BeninTravel";
    }, [titre]);

    return (
        <div className="site">
            <a className="evitement" href="#contenu">Aller au contenu</a>
            <Entete />
            <main id="contenu">{children}</main>
            <PiedDePage />
            {barre}
        </div>
    );
}

export default MiseEnPage;
