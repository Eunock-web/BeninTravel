import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import ChampTexte from "../../Commun/ChampTexte";
import { useErreurs } from "../../../hooks/useErreurs";
import type { Erreurs } from "../../../hooks/useErreurs";
import type { Coordonnees } from "../../../utils/reservation";
import { emailValide, telephoneValide } from "../../../utils/validation";

type VoyageursProps = {
    coordonnees: Coordonnees;
    lienSejour: string;
    onModifier: (coordonnees: Coordonnees) => void;
    onContinuer: () => void;
};

const idVoyageur = (index: number) => `voyageur-${index + 1}`;

const verifier = ({ noms, email, telephone }: Coordonnees) => {
    const erreurs: Erreurs = {};
    noms.forEach((nom, index) => {
        if (!nom.trim()) erreurs[idVoyageur(index)] = "Indiquez le nom complet de ce voyageur.";
    });
    if (!emailValide(email)) erreurs.email = "Indiquez une adresse e-mail valide.";
    if (!telephoneValide(telephone)) erreurs.telephone = "Indiquez un numéro avec son indicatif.";
    return erreurs;
};

/** Étape 1 : noms des voyageurs et contact. */
function Voyageurs({ coordonnees, lienSejour, onModifier, onContinuer }: VoyageursProps) {
    const { noms, email, telephone } = coordonnees;
    const { erreurs, valider, effacer } = useErreurs();

    const modifier = (id: string, changement: Partial<Coordonnees>) => {
        onModifier({ ...coordonnees, ...changement });
        effacer(id);
    };

    const continuer = (e: FormEvent) => {
        e.preventDefault();
        if (valider(verifier(coordonnees))) onContinuer();
    };

    return (
        <form className="formulaire" noValidate onSubmit={continuer}>
            <h2>Qui voyage&nbsp;?</h2>
            <div className="champs-duo">
                {noms.map((nom, index) => {
                    const id = idVoyageur(index);
                    return (
                        <ChampTexte
                            key={id}
                            id={id}
                            titre={`Voyageur ${index + 1}, nom complet`}
                            aide="Comme sur le passeport."
                            type="text"
                            autoComplete={index === 0 ? "name" : "off"}
                            placeholder="Prénom et nom"
                            value={nom}
                            erreur={erreurs[id]}
                            onChange={(valeur) => modifier(id, { noms: noms.map((n, i) => (i === index ? valeur : n)) })}
                        />
                    );
                })}
            </div>

            <h2>Où vous joindre&nbsp;?</h2>
            <div className="champs-duo">
                <ChampTexte
                    id="email"
                    titre="E-mail"
                    aide="Pour recevoir la confirmation."
                    type="email"
                    autoComplete="email"
                    placeholder="nom@exemple.com"
                    value={email}
                    erreur={erreurs.email}
                    onChange={(valeur) => modifier("email", { email: valeur })}
                />
                <ChampTexte
                    id="telephone"
                    titre="Téléphone"
                    aide="Avec l’indicatif du pays."
                    type="tel"
                    autoComplete="tel"
                    placeholder="+229"
                    value={telephone}
                    erreur={erreurs.telephone}
                    onChange={(valeur) => modifier("telephone", { telephone: valeur })}
                />
            </div>

            <div className="actions">
                <button className="btn btn-plein" type="submit">Continuer vers le paiement</button>
                <Link className="btn btn-lien" to={lienSejour}>Retour au séjour</Link>
            </div>
        </form>
    );
}

export default Voyageurs;
