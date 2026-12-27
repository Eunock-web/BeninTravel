import { Link } from "react-router-dom";
import AFournir from "./AFournir";
import Logo from "./Logo";
import { rubriques } from "../../data/rubriques";

function PiedDePage() {
    return (
        <footer className="pied" id="pied">
            <div className="conteneur">
                <div className="pied-colonnes">
                    <div className="flex flex-col items-start gap-4">
                        <Logo vers="#haut" clair />
                        <p className="max-w-[34ch]">
                            Le guide du Bénin pour celles et ceux qui y reviennent, et pour celles et ceux qui le découvrent.
                        </p>
                    </div>

                    <div>
                        <h3>Découvrir</h3>
                        <ul>
                            <li><Link to="/#destinations">Destinations</Link></li>
                            <li><Link to="/sejours">Séjours</Link></li>
                            <li><Link to="/destinations/ouidah">Ouidah</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3>Préparer son voyage</h3>
                        <ul>
                            {rubriques.map(({ id, nom }) => (
                                <li key={id}><Link to={`/preparer#${id}`}>{nom}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3>BeninTravel</h3>
                        <ul>
                            <li><Link to="/a-propos">À propos</Link></li>
                            <li><Link to="/a-propos#contact">Nous écrire</Link></li>
                        </ul>
                        <div className="mt-4 flex flex-col items-start gap-2">
                            <span>Téléphone <AFournir /></span>
                            <span>E-mail <AFournir /></span>
                        </div>
                    </div>
                </div>

                <div className="pied-bas">
                    <span>© 2026 BeninTravel</span>
                    <span>Mentions légales et conditions de vente <AFournir /></span>
                </div>
            </div>
        </footer>
    );
}

export default PiedDePage;
