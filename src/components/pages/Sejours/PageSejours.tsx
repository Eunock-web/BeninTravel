import { useSearchParams } from "react-router-dom";
import MiseEnPage from "../../Commun/MiseEnPage";
import { envies } from "../../../data/envies";
import { pages } from "../../../data/pages";
import Catalogue from "./Catalogue";

function PageSejours() {
    const [parametres] = useSearchParams();
    // /sejours?envie=memoire ouvre le catalogue déjà filtré.
    const envie = envies.find(({ id }) => id === parametres.get("envie"))?.id;

    return (
        <MiseEnPage page={pages.sejours}>
            <div className="conteneur pt-12 pb-24">
                <div className="mb-12 flex flex-col gap-4">
                    <h1>Séjours</h1>
                    <p className="chapo">De petits groupes, un guide local, un prix annoncé dès le départ.</p>
                </div>
                <Catalogue key={envie} envieInitiale={envie} />
            </div>
        </MiseEnPage>
    );
}

export default PageSejours;
