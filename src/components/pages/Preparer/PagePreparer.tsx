import MiseEnPage from "../../Commun/MiseEnPage";
import { pages } from "../../../data/pages";
import Sommaire from "./Sommaire";
import Visa from "./Visa";
import Sante from "./Sante";
import Securite from "./Securite";
import Budget from "./Budget";
import Transports from "./Transports";
import Saisons from "./Saisons";

function PagePreparer() {
    return (
        <MiseEnPage page={pages.preparer}>
            <div className="conteneur pt-12 pb-24">
                <div className="mb-16 flex flex-col gap-4">
                    <h1 className="max-w-[16ch]">Préparer son voyage</h1>
                    <p className="chapo">
                        L’essentiel à régler avant le départ. Chaque rubrique porte sa date de mise à jour et sa source.
                    </p>
                </div>
                <div className="guide">
                    <Sommaire />
                    <div>
                        <Visa />
                        <Sante />
                        <Securite />
                        <Budget />
                        <Transports />
                        <Saisons />
                    </div>
                </div>
            </div>
        </MiseEnPage>
    );
}

export default PagePreparer;
