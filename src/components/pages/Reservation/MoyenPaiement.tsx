import { useState } from "react";
import { Check, CreditCard, Smartphone } from "lucide-react";
import AFournir from "../../Commun/AFournir";
import ChampTexte from "../../Commun/ChampTexte";
import Liste from "../../Commun/Liste";

const moyens = [
    { id: "carte", nom: "Carte bancaire", Icone: CreditCard },
    { id: "mobile", nom: "Mobile Money", Icone: Smartphone },
] as const;

/** Les champs restent en lecture seule tant qu'aucun service de paiement n'est branché. */
function MoyenPaiement() {
    const [choisi, setChoisi] = useState<(typeof moyens)[number]["id"]>("carte");

    return (
        <>
            <div className="moyens-paiement" role="group" aria-label="Moyen de paiement">
                {moyens.map(({ id, nom, Icone }) => (
                    <button key={id} type="button" aria-pressed={choisi === id} onClick={() => setChoisi(id)}>
                        <Icone size={24} />
                        {nom}
                        {choisi === id && <Check size={20} />}
                    </button>
                ))}
            </div>

            {choisi === "carte" ? (
                <div className="champs-duo">
                    <div className="col-span-full">
                        <ChampTexte
                            id="carte-numero"
                            titre="Numéro de carte"
                            aide="Le paiement en ligne n’est pas encore ouvert."
                            placeholder="0000 0000 0000 0000"
                            readOnly
                        />
                    </div>
                    <ChampTexte
                        id="carte-expiration"
                        titre="Date d’expiration"
                        aide="Mois et année."
                        placeholder="MM/AA"
                        readOnly
                    />
                    <ChampTexte
                        id="carte-code"
                        titre="Code de sécurité"
                        aide="3&nbsp;chiffres au dos."
                        placeholder="000"
                        readOnly
                    />
                </div>
            ) : (
                <div className="champs-duo">
                    <div className="champ">
                        <label htmlFor="operateur">Opérateur</label>
                        <Liste id="operateur"><option>Choisir un opérateur</option></Liste>
                        <span className="legende">Liste des opérateurs <AFournir /></span>
                    </div>
                    <ChampTexte
                        id="mobile-numero"
                        titre="Numéro Mobile Money"
                        aide="Vous validez ensuite sur votre téléphone."
                        placeholder="+229"
                        readOnly
                    />
                </div>
            )}
        </>
    );
}

export default MoyenPaiement;
