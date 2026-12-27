import MiseEnPage from "../../Commun/MiseEnPage";
import { pages } from "../../../data/pages";
import Hero from "./Hero";
import Destinations from "./Destinations";
import Regions from "./Regions";
import Envies from "./Envies";
import QuandPartir from "./QuandPartir";
import SejoursChoisis from "./SejoursChoisis";
import PreparerVoyage from "./PreparerVoyage";

function Accueil() {
    return (
        <MiseEnPage page={pages.accueil}>
            <Hero />
            <Destinations />
            <Regions />
            <Envies />
            <QuandPartir />
            <SejoursChoisis />
            <PreparerVoyage />
        </MiseEnPage>
    );
}

export default Accueil;
