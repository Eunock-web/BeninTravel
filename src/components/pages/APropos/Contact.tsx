import { useState } from "react";
import type { FormEvent } from "react";
import AFournir from "../../Commun/AFournir";
import AvisFermeture from "../../Commun/AvisFermeture";
import ChampTexte from "../../Commun/ChampTexte";
import Forme from "../../Commun/Forme";
import Liste from "../../Commun/Liste";
import MessageErreur from "../../Commun/MessageErreur";
import { CONTACT_OUVERT } from "../../../data/ouverture";
import { useErreurs } from "../../../hooks/useErreurs";
import type { Erreurs } from "../../../hooks/useErreurs";
import { emailValide } from "../../../utils/validation";

const sujets = ["Une question sur un séjour", "Préparer mon voyage", "Devenir guide", "Autre sujet"];

const coordonnees: { titre: string; valeur?: string }[] = [
    { titre: "Téléphone" },
    { titre: "E-mail" },
    { titre: "Adresse" },
    { titre: "Horaires" },
];

const verifier = ({ nom, email, message }: { nom: string; email: string; message: string }) => {
    const erreurs: Erreurs = {};
    if (!nom.trim()) erreurs.nom = "Indiquez votre nom.";
    if (!emailValide(email)) erreurs.email = "Indiquez une adresse e-mail valide.";
    if (!message.trim()) erreurs.message = "Écrivez votre message.";
    return erreurs;
};

function Contact() {
    const [valeurs, setValeurs] = useState({ nom: "", email: "", sujet: sujets[0], message: "" });
    const [envoye, setEnvoye] = useState(false);
    const { erreurs, valider, effacer } = useErreurs();

    const modifier = (champ: keyof typeof valeurs, valeur: string) => {
        setValeurs({ ...valeurs, [champ]: valeur });
        effacer(champ);
    };

    const envoyer = (e: FormEvent) => {
        e.preventDefault();
        // TODO : envoyer le message, rien ne part tant que le site n'a pas de serveur.
        if (valider(verifier(valeurs))) setEnvoye(true);
    };

    const recommencer = () => {
        setValeurs({ ...valeurs, message: "" });
        setEnvoye(false);
    };

    return (
        <section className="section section-douce" id="contact">
            <div className="conteneur deux-colonnes">
                <div>
                    <h2 className="mb-8">Nous écrire</h2>
                    {envoye ? (
                        <div className="encadre" role="status">
                            <Forme nom="vague" taille={96} />
                            <h3>Message envoyé</h3>
                            <p>Délai de réponse <AFournir /></p>
                            <button className="btn btn-contour" type="button" onClick={recommencer}>
                                Écrire un autre message
                            </button>
                        </div>
                    ) : (
                        <form className="formulaire gap-6" noValidate onSubmit={envoyer}>
                            {!CONTACT_OUVERT && (
                                <AvisFermeture titre="Ce formulaire n’est pas encore ouvert.">
                                    Aucun message ne peut être envoyé pour le moment.
                                </AvisFermeture>
                            )}
                            <div className="champs-duo">
                                <ChampTexte
                                    id="nom"
                                    titre="Nom complet"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Prénom et nom"
                                    value={valeurs.nom}
                                    erreur={erreurs.nom}
                                    onChange={(nom) => modifier("nom", nom)}
                                />
                                <ChampTexte
                                    id="email"
                                    titre="E-mail"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="nom@exemple.com"
                                    value={valeurs.email}
                                    erreur={erreurs.email}
                                    onChange={(email) => modifier("email", email)}
                                />
                            </div>
                            <div className="champ">
                                <label htmlFor="sujet">Sujet</label>
                                <Liste id="sujet" value={valeurs.sujet} onChange={(e) => modifier("sujet", e.target.value)}>
                                    {sujets.map((sujet) => <option key={sujet}>{sujet}</option>)}
                                </Liste>
                            </div>
                            <div className="champ">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    value={valeurs.message}
                                    aria-invalid={Boolean(erreurs.message)}
                                    aria-describedby={erreurs.message ? "message-aide" : undefined}
                                    onChange={(e) => modifier("message", e.target.value)}
                                />
                                {erreurs.message && <MessageErreur id="message-aide" texte={erreurs.message} />}
                            </div>
                            <div className="actions">
                                <button className="btn btn-plein" type="submit" disabled={!CONTACT_OUVERT}>
                                    Envoyer le message
                                </button>
                            </div>
                        </form>
                    )}
                </div>
                <dl className="reperes">
                    {coordonnees.map(({ titre, valeur }) => (
                        <div key={titre}><dt>{titre}</dt><dd>{valeur ?? <AFournir />}</dd></div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

export default Contact;
