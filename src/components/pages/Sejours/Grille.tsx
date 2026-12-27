import CarteSejour from "../../Commun/CarteSejour";
import type { Sejour } from "../../../data/sejours";

function Grille({ resultats }: { resultats: Sejour[] }) {
    return (
        <div className="grille-cartes">
            {resultats.map((sejour) => <CarteSejour key={sejour.id} sejour={sejour} />)}
        </div>
    );
}

export default Grille;
