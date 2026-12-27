import Forme from "../../Commun/Forme";
import type { Destination } from "../../../data/destinations";
import { regions } from "../../../data/regions";

function Histoire({ destination }: { destination: Destination }) {
    const { histoire, reperes } = destination;
    const forme = regions.find(({ id }) => id === destination.region)?.forme;

    return (
        <section className="section">
            <div className="conteneur deux-colonnes">
                <div className="texte">
                    <h2>{histoire.titre}</h2>
                    {histoire.paragraphes.map((paragraphe) => <p key={paragraphe}>{paragraphe}</p>)}
                </div>
                <dl className="reperes">
                    <div>
                        <dt>Région</dt>
                        <dd className="flex items-center gap-3">
                            {forme && <Forme nom={forme} taille={36} />}
                            {reperes.region}
                        </dd>
                    </div>
                    <div><dt>Accès</dt><dd>{reperes.acces}</dd></div>
                    <div><dt>Durée conseillée</dt><dd>{reperes.duree}</dd></div>
                    <div><dt>Période</dt><dd>{reperes.periode}</dd></div>
                </dl>
            </div>
        </section>
    );
}

export default Histoire;
