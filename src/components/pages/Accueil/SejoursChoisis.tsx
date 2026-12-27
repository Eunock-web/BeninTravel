import CarteSejour from "../../Commun/CarteSejour";
import EnteteSection from "../../Commun/EnteteSection";
import { trouverSejours } from "../../../data/sejours";

function SejoursChoisis() {
    return (
        <section className="section" id="sejours">
            <div className="conteneur">
                <EnteteSection
                    titre="Trois séjours choisis"
                    chapo="De petits groupes, un guide local, un prix annoncé dès le départ."
                />
                <div className="grille-cartes">
                    {trouverSejours(["koutammakou", "ouidah", "abomey"]).map((sejour) => (
                        <CarteSejour key={sejour.id} sejour={sejour} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default SejoursChoisis;
