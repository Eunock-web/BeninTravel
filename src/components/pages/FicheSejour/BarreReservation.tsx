import { Link } from "react-router-dom";
import { formatDate } from "../../../utils/dates";
import { calculerMontants, formatFCFA, texteVoyageurs } from "../../../utils/prix";

type BarreReservationProps = {
    prix: number;
    depart: string;
    voyageurs: number;
    lienReservation: string;
};

/** Rappel du prix, collé en bas de l'écran sur mobile et tablette. */
function BarreReservation({ prix, depart, voyageurs, lienReservation }: BarreReservationProps) {
    return (
        <div className="barre-reservation" role="region" aria-label="Réservation">
            <Link to="#reserver" className="min-h-[44px] min-w-0 leading-[1.35] no-underline">
                <strong className="font-titre text-[17px] font-semibold whitespace-nowrap text-encre">
                    {formatFCFA(calculerMontants(prix, voyageurs).total)}
                </strong>
                <br />
                <span className="text-[14px] underline">{formatDate(depart)}, {texteVoyageurs(voyageurs)}</span>
            </Link>
            <Link className="btn btn-plein px-4" to={lienReservation}>Réserver ce séjour</Link>
        </div>
    );
}

export default BarreReservation;
