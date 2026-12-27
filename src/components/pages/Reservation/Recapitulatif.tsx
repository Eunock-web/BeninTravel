import { Link } from "react-router-dom";
import { Calendar, Users } from "lucide-react";
import Montants from "../../Commun/Montants";
import Photo from "../../Commun/Photo";
import type { SejourDetaille } from "../../../data/sejours";
import { formatPeriode } from "../../../utils/dates";
import { texteVoyageurs } from "../../../utils/prix";
import { lienFiche } from "../../../utils/reservation";
import type { ChoixReservation } from "../../../utils/reservation";

type RecapitulatifProps = {
    sejour: SejourDetaille;
    choix: ChoixReservation;
    /** Faux une fois le séjour réservé. */
    modifiable: boolean;
};

function Recapitulatif({ sejour, choix, modifiable }: RecapitulatifProps) {
    return (
        <aside aria-label="Votre séjour">
            <div className="encart gap-0 overflow-hidden p-0">
                <Photo legende={sejour.photo} className="aspect-[3/2]" />
                <div className="flex flex-col gap-4 p-6">
                    <h2 className="text-[22px] leading-[1.25]">{sejour.titre}</h2>
                    <div className="flex flex-col gap-1.5">
                        <span className="ligne-icone"><Calendar size={20} />{formatPeriode(choix.depart, sejour.jours)}</span>
                        <span className="ligne-icone"><Users size={20} />{texteVoyageurs(choix.voyageurs)}</span>
                    </div>
                    <Montants
                        prix={sejour.prix}
                        voyageurs={choix.voyageurs}
                        className="border-t border-bordure pt-4"
                    />
                    {modifiable && (
                        <Link className="inline-flex min-h-[44px] items-center text-[16px]" to={lienFiche(sejour.id, choix)}>
                            Modifier la date ou les voyageurs
                        </Link>
                    )}
                </div>
            </div>
        </aside>
    );
}

export default Recapitulatif;
