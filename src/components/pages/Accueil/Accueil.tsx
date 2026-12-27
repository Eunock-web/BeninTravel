import MiseEnPage from "../../Commun/MiseEnPage";
import Hero from "./Hero";
import Destinations from "./Destinations";
import Regions from "./Regions";
import Envies from "./Envies";
import QuandPartir from "./QuandPartir";

function Accueil() {
    return (
        <MiseEnPage>
            <Hero />
            <Destinations />
            <Regions />
            <Envies />
            <QuandPartir />
        </MiseEnPage>
    );
}

export default Accueil;
