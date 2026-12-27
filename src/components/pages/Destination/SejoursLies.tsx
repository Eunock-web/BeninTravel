import CarteSejour from "../../Commun/CarteSejour";
import EnteteSection from "../../Commun/EnteteSection";
import type { Destination } from "../../../data/destinations";
import { trouverSejours } from "../../../data/sejours";

function SejoursLies({ destination }: { destination: Destination }) {
    return (
        <section className="section" id="sejours">
            <div className="conteneur">
                <EnteteSection titre={`Séjours liés à ${destination.nom}`} />
                <div className="grille-cartes">
                    {trouverSejours(destination.sejours).map((sejour) => <CarteSejour key={sejour.id} sejour={sejour} />)}
                </div>
            </div>
        </section>
    );
}

export default SejoursLies;
