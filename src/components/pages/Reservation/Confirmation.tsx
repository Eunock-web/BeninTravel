import { Link } from "react-router-dom";
import AFournir from "../../Commun/AFournir";
import Forme from "../../Commun/Forme";
import type { SejourDetaille } from "../../../data/sejours";
import { formatDate, formatPeriode } from "../../../utils/dates";
import type { Coordonnees } from "../../../utils/reservation";

type ConfirmationProps = {
    sejour: SejourDetaille;
    depart: string;
    coordonnees: Coordonnees;
};

/** Étape 3 : le séjour est réservé. */
function Confirmation({ sejour, depart, coordonnees }: ConfirmationProps) {
    const suite = [
        {
            titre: "Votre guide vous écrit",
            texte: <>Il confirme l’heure et le lieu du rendez-vous. Délai <AFournir /></>,
        },
        {
            titre: "Vous préparez le départ",
            texte: "Visa, santé, sécurité et transports sont dans le guide.",
        },
        {
            titre: `Rendez-vous le ${formatDate(depart)}`,
            texte: sejour.fiche.pratique.rendezVous ?? <>Lieu de rendez-vous <AFournir /></>,
        },
    ];

    return (
        <div className="formulaire">
            <div className="flex flex-col gap-4">
                <Forme nom="tata-somba" taille={112} />
                <h1>Votre séjour est réservé</h1>
                <p>
                    Un récapitulatif part à l’adresse{" "}
                    <b className="font-semibold wrap-anywhere">{coordonnees.email}</b>.
                </p>
            </div>

            <dl className="reperes">
                <div>
                    <dt>Numéro de réservation</dt>
                    <dd className="font-titre text-[22px] font-semibold">BT-2027-0001 <AFournir>Exemple</AFournir></dd>
                </div>
                <div><dt>Dates</dt><dd>{formatPeriode(depart, sejour.jours)}</dd></div>
                <div><dt>Voyageurs</dt><dd>{coordonnees.noms.join(", ")}</dd></div>
                <div><dt>Votre contact</dt><dd>Nom et téléphone du guide <AFournir /></dd></div>
            </dl>

            <div>
                <h2 className="mb-2">La suite</h2>
                <ol className="suite">
                    {suite.map(({ titre, texte }, index) => (
                        <li key={titre}>
                            <span className="numero">{index + 1}</span>
                            <span><b className="font-semibold">{titre}</b><br />{texte}</span>
                        </li>
                    ))}
                </ol>
            </div>

            <div className="actions">
                <Link className="btn btn-plein" to="/preparer">Préparer son voyage</Link>
                <Link className="btn btn-lien" to="/">Retour à l’accueil</Link>
            </div>
        </div>
    );
}

export default Confirmation;
