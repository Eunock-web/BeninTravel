import { Link } from "react-router-dom";
import Forme from "../../Commun/Forme";
import MiseEnPage from "../../Commun/MiseEnPage";
import { pages } from "../../../data/pages";

function PageIntrouvable() {
    return (
        <MiseEnPage page={pages.introuvable}>
            <section className="section">
                <div className="conteneur flex flex-col items-start gap-6">
                    <Forme nom="pirogue" taille={112} />
                    <h1>Page introuvable</h1>
                    <p className="chapo">
                        Cette adresse n’existe pas ou n’existe plus. Reprenez la route depuis l’accueil.
                    </p>
                    <div className="actions">
                        <Link className="btn btn-plein" to="/">Retour à l’accueil</Link>
                        <Link className="btn btn-lien" to="/sejours">Voir les séjours</Link>
                    </div>
                </div>
            </section>
        </MiseEnPage>
    );
}

export default PageIntrouvable;
