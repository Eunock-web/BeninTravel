import Calendrier from "../../Commun/Calendrier";
import EnteteSection from "../../Commun/EnteteSection";
import IconeClimat from "../../Commun/IconeClimat";
import { mois, saisons } from "../../../data/saisons";

/** `colonnes` : place sur la frise, la colonne 2 étant janvier. */
const fetesFrise = [
    { nom: "Vodun Days", texte: "Ouidah", colonnes: "2 / 4" },
    { nom: "Nonvitcha", texte: "Grand-Popo, à la Pentecôte", colonnes: "6 / 8" },
    { nom: "Fête nationale, le 1er août", texte: "Fête de l’igname à Savalou, le 15\u00a0août", colonnes: "9 / 12" },
];

function QuandPartir() {
    return (
        <section className="section section-douce" id="quand">
            <div className="conteneur">
                <EnteteSection
                    titre="Quand partir"
                    chapo="De décembre à mars, le temps est sec dans tout le pays. C’est la période la plus simple pour voyager."
                />

                <div className="frise">
                    {mois.map((nom, index) => (
                        <div key={nom} className="frise-mois" style={{ gridColumn: index + 2, gridRow: 1 }}>{nom}</div>
                    ))}
                    {saisons.map(({ zone, periodes }, ligne) => [
                        <div key={zone} className="frise-zone" style={{ gridColumn: 1, gridRow: ligne + 2 }}>{zone}</div>,
                        ...periodes.map(({ debut, fin, climat, nom }) => (
                            <div
                                key={`${zone}-${debut}`}
                                className={`saison saison-${climat}`}
                                style={{ gridColumn: `${debut + 1} / ${fin + 2}`, gridRow: ligne + 2 }}
                            >
                                <IconeClimat climat={climat} />
                                {nom}
                            </div>
                        )),
                    ])}
                    {fetesFrise.map(({ nom, texte, colonnes }) => (
                        <div key={nom} className="frise-fete" style={{ gridColumn: colonnes, gridRow: 4 }}>
                            <b>{nom}</b>
                            {texte}
                        </div>
                    ))}
                </div>

                <div className="frise-mobile">
                    <Calendrier />
                </div>

                <p className="legende mt-8">
                    La Gaani, à Nikki, change de date chaque année. Vérifiez les dates des fêtes avant de réserver.
                </p>
            </div>
        </section>
    );
}

export default QuandPartir;
