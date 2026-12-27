import { useState } from "react";
import { Navigate, useParams, useSearchParams } from "react-router-dom";
import MiseEnPage from "../../Commun/MiseEnPage";
import { trouverSejourDetaille } from "../../../data/sejours";
import type { SejourDetaille } from "../../../data/sejours";
import { lienFiche, lireChoix } from "../../../utils/reservation";
import type { ChoixReservation, Coordonnees } from "../../../utils/reservation";
import Etapes from "./Etapes";
import type { Etape } from "./Etapes";
import Recapitulatif from "./Recapitulatif";
import Voyageurs from "./Voyageurs";

function Reservation({ sejour, choix }: { sejour: SejourDetaille; choix: ChoixReservation }) {
    const [etape, setEtape] = useState<Etape>(1);
    const [coordonnees, setCoordonnees] = useState<Coordonnees>({
        noms: Array(choix.voyageurs).fill(""),
        email: "",
        telephone: "",
    });

    const aller = (prochaine: Etape) => {
        setEtape(prochaine);
        window.scrollTo(0, 0);
    };

    return (
        <MiseEnPage titre={etape === 3 ? "Séjour réservé" : "Réserver votre séjour"}>
            <div className="conteneur pt-10 pb-24">
                <div className="mb-12 flex flex-col gap-6">
                    {etape < 3 && <h1>Réserver votre séjour</h1>}
                    <Etapes actuelle={etape} />
                </div>
                <div className="reservation">
                    {etape === 1 && (
                        <Voyageurs
                            coordonnees={coordonnees}
                            lienSejour={lienFiche(sejour.id, choix)}
                            onModifier={setCoordonnees}
                            onContinuer={() => aller(2)}
                        />
                    )}
                    <Recapitulatif sejour={sejour} choix={choix} modifiable={etape < 3} />
                </div>
            </div>
        </MiseEnPage>
    );
}

function PageReservation() {
    const { id } = useParams();
    const [parametres] = useSearchParams();
    const sejour = trouverSejourDetaille(id);

    if (!sejour) return <Navigate to="/sejours" replace />;

    // Une autre adresse est une autre réservation : la clé remet le formulaire à zéro.
    return <Reservation key={`${id}?${parametres}`} sejour={sejour} choix={lireChoix(parametres, sejour)} />;
}

export default PageReservation;
