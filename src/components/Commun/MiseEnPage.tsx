import type { ReactNode } from "react";
import Entete from "./Entete";
import PiedDePage from "./PiedDePage";
import type { InfosPage } from "../../data/pages";
import { useInfosPage } from "../../hooks/useInfosPage";

type MiseEnPageProps = {
    page: InfosPage;
    /** Barre collée en bas de l'écran sur mobile. */
    barre?: ReactNode;
    children: ReactNode;
};

/** Structure commune aux pages : en-tête, contenu, pied de page. */
function MiseEnPage({ page, barre, children }: MiseEnPageProps) {
    useInfosPage(page);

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
