import AFournir from "../../Commun/AFournir";
import type { Fiche } from "../../../data/fiches";

function InfosPratiques({ fiche }: { fiche: Fiche }) {
    const { rendezVous, niveau, hebergement, sante } = fiche.pratique;
    const reperes = [
        { titre: "Point de rendez-vous", valeur: rendezVous },
        { titre: "Niveau de marche", valeur: niveau },
        { titre: "Hébergement", valeur: hebergement },
        { titre: "Santé et sécurité", valeur: sante },
    ];

    return (
        <section className="fiche-bloc">
            <h2>Infos pratiques</h2>
            <dl className="reperes">
                {reperes.map(({ titre, valeur }) => (
                    <div key={titre}><dt>{titre}</dt><dd>{valeur ?? <AFournir />}</dd></div>
                ))}
            </dl>
        </section>
    );
}

export default InfosPratiques;
