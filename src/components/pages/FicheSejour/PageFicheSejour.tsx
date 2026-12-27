import { useState } from "react";
import { Navigate, useParams, useSearchParams } from "react-router-dom";
import MiseEnPage from "../../Commun/MiseEnPage";
import { infosSejour } from "../../../data/pages";
import { trouverSejourDetaille } from "../../../data/sejours";
import type { SejourDetaille } from "../../../data/sejours";
import { lireChoix, lienReservation } from "../../../utils/reservation";
import Presentation from "./Presentation";
import Resume from "./Resume";
import Reserver from "./Reserver";
import BarreReservation from "./BarreReservation";
import Programme from "./Programme";
import Compris from "./Compris";
import Localisation from "./Localisation";
import InfosPratiques from "./InfosPratiques";
import Annulation from "./Annulation";
import Questions from "./Questions";

function FicheSejour({ sejour }: { sejour: SejourDetaille }) {
    const [parametres] = useSearchParams();
    const [choix, setChoix] = useState(() => lireChoix(parametres, sejour));
    const lien = lienReservation(sejour.id, choix);
    const { fiche } = sejour;

    return (
        <MiseEnPage
            page={infosSejour(sejour)}
            barre={<BarreReservation {...choix} prix={sejour.prix} lienReservation={lien} />}
        >
            <div className="conteneur pt-4">
                <Presentation sejour={sejour} />
                <div className="fiche">
                    <div>
                        <Resume fiche={fiche} />
                    </div>
                    <Reserver
                        sejour={sejour}
                        {...choix}
                        lienReservation={lien}
                        onDepart={(depart) => setChoix({ ...choix, depart })}
                        onVoyageurs={(voyageurs) => setChoix({ ...choix, voyageurs })}
                    />
                    <div>
                        <Programme fiche={fiche} />
                        <Compris fiche={fiche} />
                        <Localisation sejour={sejour} />
                        <InfosPratiques fiche={fiche} />
                        <Annulation fiche={fiche} />
                        <Questions fiche={fiche} />
                    </div>
                </div>
            </div>
        </MiseEnPage>
    );
}

function PageFicheSejour() {
    const { id } = useParams();
    const sejour = trouverSejourDetaille(id);

    return sejour ? <FicheSejour key={sejour.id} sejour={sejour} /> : <Navigate to="/sejours" replace />;
}

export default PageFicheSejour;
