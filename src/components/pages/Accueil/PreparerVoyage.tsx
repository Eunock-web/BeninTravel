import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Photo from "../../Commun/Photo";
import { rubriques } from "../../../data/rubriques";

function PreparerVoyage() {
    return (
        <section className="section section-suite" id="preparer">
            <div className="conteneur preparer">
                <Photo legende="gare routière de Cotonou, départ du matin" />
                <div>
                    <h2>Préparer son voyage</h2>
                    <p className="my-4 text-encre-douce">
                        Chaque rubrique porte sa date de mise à jour et le lien vers sa source officielle.
                    </p>
                    <ul>
                        {rubriques.map(({ id, nom, resume, Icone }) => (
                            <li key={id} className="max-w-none">
                                <Link className="rubrique-lien" to={`/preparer#${id}`}>
                                    <Icone size={24} />
                                    <span><b>{nom}</b>{resume}</span>
                                    <ChevronRight size={20} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default PreparerVoyage;
