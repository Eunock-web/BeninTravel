import { Navigate, useParams } from "react-router-dom";
import MiseEnPage from "../../Commun/MiseEnPage";
import { trouverSejourDetaille } from "../../../data/sejours";
import type { SejourDetaille } from "../../../data/sejours";
import Presentation from "./Presentation";
import Resume from "./Resume";

function FicheSejour({ sejour }: { sejour: SejourDetaille }) {
    const { fiche } = sejour;

    return (
        <MiseEnPage titre={sejour.titre}>
            <div className="conteneur pt-4">
                <Presentation sejour={sejour} />
                <div className="fiche">
                    <div>
                        <Resume fiche={fiche} />
                    </div>
                </div>
            </div>
        </MiseEnPage>
    );
}

function PageFicheSejour() {
    const { id } = useParams();
    const sejour = trouverSejourDetaille(id);

    return sejour ? <FicheSejour key={sejour.id} sejour={sejour} /> : <Navigate to="/sejours" replace />;
}

export default PageFicheSejour;
