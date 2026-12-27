import { Link } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import AFournir from "../../Commun/AFournir";
import AvisSecurite from "../../Commun/AvisSecurite";
import Liste from "../../Commun/Liste";
import Montants from "../../Commun/Montants";
import type { SejourDetaille } from "../../../data/sejours";
import { formatDate } from "../../../utils/dates";
import { formatEuros, formatFCFA } from "../../../utils/prix";

type ReserverProps = {
    sejour: SejourDetaille;
    depart: string;
    voyageurs: number;
    lienReservation: string;
    onDepart: (date: string) => void;
    onVoyageurs: (nombre: number) => void;
};

function Reserver({ sejour, depart, voyageurs, lienReservation, onDepart, onVoyageurs }: ReserverProps) {
    const { prix, departs, voyageursMax, regions } = sejour;

    return (
        <aside id="reserver" aria-label="Réserver ce séjour">
            <div className="encart">
                <div>
                    <strong className="font-titre text-[22px] leading-[1.3] font-bold">{formatFCFA(prix)}</strong>
                    <div className="legende">par personne, environ {formatEuros(prix)}</div>
                </div>

                <div className="champ">
                    <label htmlFor="date">Date de départ</label>
                    <Liste id="date" value={depart} onChange={(e) => onDepart(e.target.value)}>
                        {departs.map((date) => <option key={date} value={date}>{formatDate(date)}</option>)}
                    </Liste>
                    <span className="legende">Date d’exemple. Calendrier des départs <AFournir /></span>
                </div>

                <div className="champ">
                    <span className="champ-titre" id="voyageurs">Voyageurs</span>
                    <div className="compteur" role="group" aria-labelledby="voyageurs">
                        <button
                            type="button"
                            aria-label="Retirer un voyageur"
                            disabled={voyageurs <= 1}
                            onClick={() => onVoyageurs(voyageurs - 1)}
                        >
                            <Minus size={20} />
                        </button>
                        <span aria-live="polite" className="font-semibold">{voyageurs}</span>
                        <button
                            type="button"
                            aria-label="Ajouter un voyageur"
                            disabled={voyageurs >= voyageursMax}
                            onClick={() => onVoyageurs(voyageurs + 1)}
                        >
                            <Plus size={20} />
                        </button>
                    </div>
                    <span className="legende">
                        {voyageurs >= voyageursMax
                            ? `Le maximum de ${voyageursMax} voyageurs est atteint.`
                            : `${voyageursMax} voyageurs maximum par départ.`}
                    </span>
                </div>

                <Montants prix={prix} voyageurs={voyageurs} />

                <Link className="btn btn-plein w-full" to={lienReservation}>Réserver ce séjour</Link>

                {regions.includes("nord") && <AvisSecurite action="réserver" className="border-t border-bordure pt-5" />}
            </div>
        </aside>
    );
}

export default Reserver;
