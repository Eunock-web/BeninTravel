import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import AFournir from "../../Commun/AFournir";
import AvisSecurite from "../../Commun/AvisSecurite";
import MessageErreur from "../../Commun/MessageErreur";
import { RESERVATION_OUVERTE } from "../../../data/ouverture";
import type { SejourDetaille } from "../../../data/sejours";
import { calculerMontants, formatFCFA } from "../../../utils/prix";
import type { Coordonnees } from "../../../utils/reservation";
import MoyenPaiement from "./MoyenPaiement";

const DUREE_SIMULATION = 1100;

type PaiementProps = {
    sejour: SejourDetaille;
    coordonnees: Coordonnees;
    onRevenir: () => void;
    onPaye: () => void;
};

/** « Guide local, nuit chez l'habitant, 3 repas par jour » */
const enPhrase = (elements: string[]) =>
    elements.map((texte, index) => (index === 0 ? texte : texte[0].toLowerCase() + texte.slice(1))).join(", ");

/** Étape 2 : vérification et paiement. */
function Paiement({ sejour, coordonnees, onRevenir, onPaye }: PaiementProps) {
    const [conditions, setConditions] = useState<"a-lire" | "oubliees" | "acceptees">("a-lire");
    const [enCours, setEnCours] = useState(false);
    const { noms, email, telephone } = coordonnees;
    const { total } = calculerMontants(sejour.prix, noms.length);

    // TODO : appeler le service de paiement. Pour l'instant, on attend puis on confirme sans rien débiter.
    useEffect(() => {
        if (!enCours) return;
        const minuteur = setTimeout(onPaye, DUREE_SIMULATION);
        return () => clearTimeout(minuteur);
    }, [enCours, onPaye]);

    const payer = () => {
        if (conditions === "acceptees") setEnCours(true);
        else setConditions("oubliees");
    };

    return (
        <div className="formulaire">
            <h2>Vérifiez votre réservation</h2>
            <dl className="reperes">
                <div><dt>Voyageurs</dt><dd>{noms.join(", ")}</dd></div>
                <div><dt>Contact</dt><dd className="wrap-anywhere">{email}, {telephone}</dd></div>
                <div><dt>Inclus</dt><dd>{enPhrase(sejour.fiche.inclus)}</dd></div>
                <div><dt>Annulation</dt><dd>{sejour.fiche.annulation ?? <>Conditions <AFournir /></>}</dd></div>
            </dl>

            <h2>Comment souhaitez-vous payer&nbsp;?</h2>
            <MoyenPaiement />

            <div>
                <label className="case">
                    <input
                        type="checkbox"
                        checked={conditions === "acceptees"}
                        aria-describedby={conditions === "oubliees" ? "conditions-aide" : undefined}
                        onChange={(e) => setConditions(e.target.checked ? "acceptees" : "a-lire")}
                    />
                    J’accepte les conditions de vente et d’annulation.
                </label>
                {conditions === "oubliees" && (
                    <div role="alert">
                        <MessageErreur id="conditions-aide" texte="Acceptez les conditions pour continuer." />
                    </div>
                )}
            </div>

            {sejour.regions.includes("nord") && <AvisSecurite action="payer" />}

            <div className="actions">
                <button
                    className="btn btn-plein"
                    type="button"
                    aria-busy={enCours}
                    disabled={!RESERVATION_OUVERTE}
                    onClick={payer}
                >
                    {enCours ? <><LoaderCircle size={20} className="animate-spin" />Paiement en cours</> : `Payer ${formatFCFA(total)}`}
                </button>
                <button className="btn btn-lien" type="button" onClick={onRevenir}>Revenir aux voyageurs</button>
            </div>
        </div>
    );
}

export default Paiement;
