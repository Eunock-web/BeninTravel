import { Link } from "react-router-dom";
import EnteteSection from "../../Commun/EnteteSection";
import Forme from "../../Commun/Forme";
import { envies } from "../../../data/envies";

function Envies() {
    return (
        <section className="section">
            <div className="conteneur">
                <EnteteSection titre="Partir selon son envie" />
                <ul className="envies">
                    {envies.map(({ id, nom, texte, forme }) => (
                        <li key={id}>
                            <Link to={`/sejours?envie=${id}`}>
                                <Forme nom={forme} taille={104} />
                                <div className="flex flex-col gap-1.5">
                                    <h3>{nom}</h3>
                                    <p>{texte}</p>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Envies;
